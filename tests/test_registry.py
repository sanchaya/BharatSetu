import unittest
from scripts.audit_registry import audit

class RegistryTests(unittest.TestCase):
    def setUp(self):
        self.source = dict(id="example", url="https://example.org", enabled=False, rights_review="pending")
        self.data = dict(version=1, sources=[self.source])
    def test_disabled(self):
        self.assertEqual(audit(self.data), {"registered": 1, "enabled": 0})
    def test_unreviewed(self):
        self.source["enabled"] = True
        with self.assertRaises(ValueError):
            audit(self.data)
    def test_approved(self):
        self.source.update(enabled=True, rights_review="approved", rights_reference="example terms", rate_limit="1 request/sec")
        self.assertEqual(audit(self.data)["enabled"], 1)
    def test_duplicate(self):
        self.data["sources"].append(self.source.copy())
        with self.assertRaises(ValueError):
            audit(self.data)
    def test_insecure(self):
        self.source["url"] = "http://example.org"
        with self.assertRaises(ValueError):
            audit(self.data)

if __name__ == "__main__":
    unittest.main()
