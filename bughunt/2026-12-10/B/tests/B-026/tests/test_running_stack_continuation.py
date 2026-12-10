import unittest
from datetime import timedelta

from foreman.cli import apply_orders
from foreman.config import load_templates
from foreman.engine import compute
from foreman.orders import plan
from tests.helpers import FakeGitHub, NOW, pr, sha, task, tasks, world


class RunningStackContinuation(unittest.TestCase):
    def test_quiet_but_unstalled_pr_keeps_one_integration_order_until_the_head_changes(self):
        board = tasks(task('A1'),task('A2',needs=['A1']))
        state, gh = {}, FakeGitHub({})
        child = pr(8,pushed=20,head=sha(8),body='Task: A2\nWaiting for base: #7')
        def tick(minutes,base,current,orders):
            w = world(board, {'A1':[base],'A2':[current]}, orders=orders,now=NOW+timedelta(minutes=minutes),
                      codex_first=True,stacked_starts=True,timing={'rebase_quiet_minutes':5})
            views,_ = compute(w,state)
            actions,_ = plan(views,w,state)
            return [a for a in actions if a.task=='A2'],apply_orders(gh,w,state,actions,load_templates())
        tick(0,pr(7),child,[])
        merged = pr(7,state='merged',merged=0)
        actions,orders = tick(5,merged,child,[])
        self.assertEqual([(a.op,a.kind) for a in actions],[('file','continue')])
        issued = next(o for o in orders if o.task=='A2')
        issued.launched_at = NOW+timedelta(minutes=6)
        actions,orders = tick(10,merged,child,orders)
        self.assertEqual([(a.op,a.order_id) for a in actions],[])
        self.assertEqual([o.order_id for o in orders if o.task=='A2'],[issued.order_id])
        actions,orders = tick(15,merged,pr(8,pushed=-12,head=sha(9)),orders)
        self.assertEqual([(a.op,a.order_id) for a in actions],[('close',issued.order_id)])
