"""Run with original archives available. Assertions do not embed private totals."""
import unittest
from decimal import Decimal
from analytics import process, number, metrics

class Checks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.history, cls.recent = process()

    def test_coverage(self):
        for snapshot in (self.history,self.recent):
            quality = snapshot['quality']
            self.assertEqual(quality['chartRows'],quality['chartVideos']*quality['days'])
            self.assertLess(quality['chartViews'],snapshot['total'][0])
            self.assertEqual(sum(snapshot['days'].values()),snapshot['total'][0])
            self.assertLessEqual(quality['sums'][0],snapshot['total'][0])
            self.assertEqual(quality['rows'],len(snapshot['records']))

    def test_windows(self):
        self.assertEqual(list(self.history['days'].items())[-28:],list(self.recent['days'].items()))
        self.assertEqual(self.history['last'],self.recent['last'])
        self.assertLess(self.history['last'],self.history['end'])
        self.assertGreater(self.recent['quality']['missing'][0],0)

    def test_parser(self):
        self.assertEqual(metrics(['Total','','','','9','1.25','-1','200','0.5']),[9,Decimal('1.25'),-1,200,Decimal('0.5')])
        self.assertIsNone(number('',4))
        for v,col in [('101',8),('1.5',4),('-1',7),('NaN',5)]:
            self.assertRaises(ValueError,number,v,col)

    def test_separation(self):
        for s in (self.history,self.recent):
            self.assertTrue(all(r['name']!='Total' for r in s['records']))
            self.assertEqual(s['quality']['sums'][0],sum(r['m'][0] for r in s['records'] if r['m'][0] is not None))
        self.assertLess(self.history['quality']['sums'][0],self.history['total'][0])
        self.assertEqual(self.recent['quality']['sums'][0],self.recent['total'][0])

if __name__=='__main__':
    unittest.main()
