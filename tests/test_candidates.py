import unittest
from pipelines.candidates import normalize, changes

class CandidateTests(unittest.TestCase):
    def setUp(self):
        self.raw = dict(id="fixture-1", label="Synthetic place", url="https://example.org/place")
    def test_repeat(self):
        a = normalize("fixture", [self.raw])
        self.assertEqual(changes(a, normalize("fixture", [self.raw])), dict(added=[], changed=[], missing=[]))
        self.assertEqual(a[0]["status"], "unverified")
    def test_change(self):
        a = normalize("fixture", [self.raw])
        b = normalize("fixture", [dict(self.raw, label="Updated")])
        self.assertEqual(changes(a,b)["changed"], b)
        self.assertEqual(changes([],b)["added"], b)
        self.assertEqual(changes(b,[])["missing"], b)
    def test_duplicate(self):
        with self.assertRaises(ValueError):
            normalize("fixture", [self.raw,self.raw])
    def test_url(self):
        with self.assertRaises(ValueError):
            normalize("fixture", [dict(self.raw,url="http://example.org")])
