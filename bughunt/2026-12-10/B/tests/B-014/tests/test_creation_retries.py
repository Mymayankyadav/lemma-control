import unittest

from foreman.gh import GitHub, GitHubError


class CommittedThenFailed(GitHub):
    def __init__(self, error):
        super().__init__(token='synthetic')
        self.backoff = 0
        self.error = error
        self.requests = 0
        self.created = []

    def _request_once(self, method, path, params, body, etag):
        self.requests += 1
        if method == 'POST':
            self.created.append(dict(body))
        if self.requests == 1:
            raise self.error
        return 201, {'number': 100 + self.requests}, None


class CreationRetriesTest(unittest.TestCase):
    def test_ambiguous_creation_is_not_automatically_sent_twice(self):
        for path, payload in [
            ('repos/fixture/control/issues', {'title': 'B-X1-1 · builder · X1', 'labels': ['order']}),
            ('repos/fixture/control/issues/3/comments', {'body': 'Synthetic scheduled digest'}),
        ]:
            for error in (TimeoutError('response lost after commit'), GitHubError(504, 'upstream response lost')):
                with self.subTest(path=path, error=type(error).__name__):
                    client = CommittedThenFailed(error)
                    try:
                        client.write('POST', path, payload)
                    except GitHubError:
                        pass  # An uncertain creation must be reconciled by the caller or next tick.
                    self.assertEqual(len(client.created), 1)

    def test_transient_reads_are_still_retried(self):
        client = CommittedThenFailed(GitHubError(503, 'temporary read outage'))
        self.assertEqual(client.get('repos/fixture/control/issues/1')['number'], 102)
        self.assertEqual(client.requests, 2)
        self.assertEqual(client.created, [])


if __name__ == '__main__':
    unittest.main()
