"""Checks for the public showcase. Run: python -m unittest discover tests"""
import json
import re
import unittest
from datetime import date
from pathlib import Path

ROOT = Path(__file__).parent.parent
PHASE = "A pilot starts only after a written agreement"
TEXT = {".md", ".json", ".html", ".css", ".js", ".svg", ".py"}


def data(name):
    return json.loads((ROOT / "demo-data" / f"{name}.json").read_text(encoding="utf-8"))


def files():
    return [p for p in ROOT.rglob("*") if p.is_file() and ".git" not in p.parts and "__pycache__" not in p.parts]


class Showcase(unittest.TestCase):
    def test_records_point_to_each_other(self):
        agencies = {a["slug"] for a in data("agencies")}
        towns = {d["name"] for d in data("destinations")}
        self.assertTrue(all(h["town"] in towns for h in data("establishments")))
        for tour in data("tours"):
            self.assertIn(tour["agency_slug"], agencies)
            self.assertTrue(all(s["town"] in towns and s["nights"] > 0 for s in tour["stops"]))
            self.assertTrue(all(date.fromisoformat(d) for d in tour["departures"]))

    def test_data_is_visibly_fictional(self):
        for record in data("establishments") + data("agencies"):
            self.assertRegex(record["name"], r"Example|Sample|Demo|Ejemplo")
            self.assertTrue(record["website"].startswith("https://example.com/"))
            self.assertFalse({"email", "phone", "contact"} & set(record))
        self.assertTrue(all("(fictional)" in t["title"] for t in data("tours")))

    def test_no_contacts_or_keys(self):
        patterns = [r"[\w.+-]+@[\w-]+\.[a-z]{2,}", r"\+\d[\d ]{8,}", r"gh[opsu]_\w{20,}", r"sk-[\w-]{20,}", r"AKIA\w{16}", r"-----BEGIN", r"[A-Z]:\\+Users"]
        for path in files():
            if path.suffix in TEXT and path != Path(__file__):
                for pattern in patterns:
                    self.assertIsNone(re.search(pattern, path.read_text(encoding="utf-8")), f"{path.name}: {pattern}")

    def test_only_expected_file_types(self):
        self.assertEqual({p.suffix for p in files()} - TEXT - {".webp", ""}, set())

    def test_status_is_honest(self):
        page = (ROOT / "README.md").read_text(encoding="utf-8")
        for phrase in ("Status: business validation", "no clients, partners, bookings or revenue", PHASE):
            self.assertIn(phrase, page)

    def test_local_links_work(self):
        for page in ROOT.rglob("*.md"):
            for link in re.findall(r"\]\((?!https?:)([^)#]+)", page.read_text(encoding="utf-8")):
                self.assertTrue((page.parent / link).exists(), f"{page.name}: {link}")


if __name__ == "__main__":
    unittest.main()
