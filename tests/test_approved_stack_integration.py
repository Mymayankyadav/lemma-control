import unittest
from datetime import timedelta

from foreman.engine import compute
from foreman.orders import plan
from tests.helpers import NOW, pr, ready, sha, task, tasks, verdict, world


class ApprovedStackIntegration(unittest.TestCase):
    def test_approved_pre_review_still_takes_main_before_ready(self):
        head, next_head = sha(8), sha(9)
        oid = f'R-A2-{head[:7]}-1'
        board = tasks(task('A1'), task('A2', needs=['A1']))
        state = {'orders': {oid: {'head':head, 'kind':'reviewer', 'task':'A2'}}}
        child = pr(8, head=head, pushed=20, body='Task: A2\nWaiting for base: #7',
                   verdicts=[verdict('approve',oid,head)])

        def tick(minutes, base, current):
            w = world(board, {'A1':[base], 'A2':[current]}, now=NOW+timedelta(minutes=minutes),
                      codex_first=True, stacked_starts=True, prereview_stacked=True,
                      timing={'rebase_quiet_minutes':5})
            views, _ = compute(w,state)
            actions, _ = plan(views,w,state)
            return views['A2'], [a for a in actions if a.task=='A2' and a.op=='file']

        view, filed = tick(0,pr(7),child)
        self.assertEqual((view.state,filed),('waiting',[]))
        merged = pr(7,state='merged',merged=0)
        view, filed = tick(5,merged,child)
        self.assertEqual([a.kind for a in filed],['continue'])
        self.assertTrue(view.rebase_due)
        self.assertFalse(filed[0].ready_only)
        self.assertIn('merge main',filed[0].reason)
        self.assertIn('merge origin/main',filed[0].fields['stack_line'])

        integrated = pr(8,head=next_head,pushed=-7,readies=[ready(next_head,at=-8)],verdicts=child.verdicts)
        view, filed = tick(10,merged,integrated)
        self.assertEqual(view.state,'review')
        self.assertEqual([a.kind for a in filed],['reviewer'])
