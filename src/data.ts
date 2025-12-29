import { Employee } from './types';

// Helper to format dates from DD/MM/YYYY to YYYY-MM-DD
const formatDate = (dateStr: string | null | undefined): string | undefined => {
  if (!dateStr) return undefined;
  const parts = dateStr.split('/');
  if (parts.length !== 3) return undefined;
  const [day, month, year] = parts;
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
};

// This list is ordered exactly as in the provided image.
export const EMPLOYEES: Employee[] = [
  // --- Group 1: Grocery ---
  { id: '10002066', name: 'رمضان على عيد', code: '10002066', jobTitle: 'مشرف حركة السيارات', hireDate: formatDate('16/01/2000'), birthDate: formatDate('08/01/1977'), category: 'الحركة' },
  { id: '10011448', name: 'ابراهيم شوقى احمد', code: '10011448', jobTitle: 'سائق جروسرى', hireDate: formatDate('05/12/2007'), birthDate: formatDate('28/10/1977'), category: 'الحركة' },
  { id: '10010198', name: 'سيد محمد سيد', code: '10010198', jobTitle: 'مشرف سيارات', hireDate: formatDate('19/08/2007'), birthDate: formatDate('06/07/1970'), category: 'مركبات' },
  { id: '10020431', name: 'على عيد محمد على', code: '10020431', jobTitle: 'سائق جروسرى', hireDate: formatDate('18/03/2010'), birthDate: formatDate('09/07/1982'), phoneNumber: '01275589142', category: 'الحركة' },
  { id: '10024393', name: 'محمد سالم مصطفى', code: '10024393', jobTitle: 'سائق جروسرى', hireDate: formatDate('04/11/2010'), birthDate: formatDate('06/06/1978'), phoneNumber: '01014289898', category: 'الحركة' },
  { id: '10028962', name: 'محمد عبده جمعة', code: '10028962', jobTitle: 'سائق جروسرى', hireDate: formatDate('20/12/2011'), birthDate: formatDate('02/01/1973'), category: 'الحركة' },
  { id: '10029508', name: 'ايهاب سعيد سليمان', code: '10029508', jobTitle: 'سائق جروسرى', hireDate: formatDate('29/02/2012'), birthDate: formatDate('27/09/1973'), phoneNumber: '01208239390', category: 'الحركة' },
  { id: '10034910', name: 'محمد صدقي محمد', code: '10034910', jobTitle: 'سائق جروسرى', hireDate: formatDate('09/02/2015'), birthDate: formatDate('30/07/1980'), category: 'الحركة' },
  { id: '10036271', name: 'محمد فؤاد محمد', code: '10036271', jobTitle: 'سائق جروسرى', hireDate: formatDate('01/06/2016'), birthDate: formatDate('05/06/1982'), phoneNumber: '01286861490', category: 'الحركة' },
  { id: '10037760', name: 'مرعى موسى حجازى', code: '10037760', jobTitle: 'سائق جروسرى', hireDate: formatDate('05/06/2017'), birthDate: formatDate('13/03/1989'), category: 'الحركة' },
  { id: '10038077', name: 'يونس احمد عوض الله', code: '10038077', jobTitle: 'سائق جروسرى', hireDate: formatDate('01/11/2017'), birthDate: formatDate('14/12/1987'), phoneNumber: '01276227712', category: 'الحركة' },
  { id: '10038085', name: 'ايمن محمد ابراهيم', code: '10038085', jobTitle: 'سائق جروسرى', hireDate: formatDate('01/11/2017'), birthDate: formatDate('27/04/1976'), category: 'الحركة' },
  { id: '10038129', name: 'تامر محمد احمد', code: '10038129', jobTitle: 'سائق جروسرى', hireDate: formatDate('01/12/2017'), birthDate: formatDate('27/04/1985'), phoneNumber: '01278822581', category: 'الحركة' },
  { id: '10038489', name: 'كمال محمد حسن محمد', code: '10038489', jobTitle: 'سائق جروسرى', category: 'الحركة' },
  { id: '10039316', name: 'محمد سيد مصطفي', code: '10039316', jobTitle: 'سائق جروسرى', hireDate: formatDate('01/11/2018'), birthDate: formatDate('14/07/1975'), phoneNumber: '01204759422', category: 'الحركة' },
  { id: '10040372', name: 'اسامة سعد عبد السلام', code: '10040372', jobTitle: 'سائق جروسرى', hireDate: formatDate('01/06/2019'), birthDate: formatDate('08/05/1974'), category: 'الحركة' },
  { id: '10041050', name: 'هانى عثمان حسن', code: '10041050', jobTitle: 'سائق جروسرى', hireDate: formatDate('01/02/2020'), birthDate: formatDate('15/09/1985'), phoneNumber: '01202839196', category: 'الحركة' },
  { id: '10041411', name: 'جمال عبد البديع محمد', code: '10041411', jobTitle: 'سائق جروسرى', hireDate: formatDate('13/07/2020'), birthDate: formatDate('07/10/1980'), phoneNumber: '01204154627', category: 'الحركة' },
  { id: '10045494', name: 'مصطفى ربيع حسين', code: '10045494', jobTitle: 'سائق جروسرى', hireDate: formatDate('22/04/2024'), birthDate: formatDate('03/08/1987'), phoneNumber: '01111446429', category: 'الحركة' },
  { id: '10045689', name: 'محمد صالح محمد عبدالله', code: '10045689', jobTitle: 'سائق جروسرى', hireDate: formatDate('15/07/2024'), birthDate: formatDate('09/11/1979'), phoneNumber: '01032510790', category: 'الحركة' },
  { id: '10045963', name: 'ابراهيم عبد العال طليبة', code: '10045963', jobTitle: 'سائق جروسرى', hireDate: formatDate('10/10/2024'), birthDate: formatDate('19/02/1983'), phoneNumber: '01070532375', category: 'الحركة' },
  { id: '10046146', name: 'عبد العظيم احمد عبد العظيم', code: '10046146', jobTitle: 'سائق جروسرى', hireDate: formatDate('08/12/2024'), birthDate: formatDate('28/05/1984'), category: 'الحركة' },
  { id: '10046389', name: 'محمد محمود طه', code: '10046389', jobTitle: 'سائق جروسرى', hireDate: formatDate('09/04/2025'), birthDate: formatDate('22/05/1986'), category: 'الحركة' },
  { id: '10046828', name: 'مصطفى رزق سالم نصار', code: '10046828', jobTitle: 'سائق جروسرى', hireDate: formatDate('15/09/2025'), birthDate: formatDate('02/12/1979'), phoneNumber: '01098387396', category: 'الحركة' },
  { id: '10046875', name: 'حسين عبد العزيز محمد سليمان', code: '10046875', jobTitle: 'سائق جروسرى', hireDate: formatDate('13/10/2025'), birthDate: formatDate('19/10/1981'), phoneNumber: '01004295019', category: 'الحركة' },

  // --- Group 2: Bus ---
  { id: '10010056', name: 'احمد محمد فؤاد', code: '10010056', jobTitle: 'مشرف حركة سيارات', hireDate: formatDate('29/08/2007'), birthDate: formatDate('10/08/1969'), category: 'مركبات' },
  { id: '10001861', name: 'رافت عبدالرؤوف مرسى', code: '10001861', jobTitle: 'سائق اتوبيس', hireDate: formatDate('01/10/2001'), birthDate: formatDate('09/04/1966'), phoneNumber: '01275088022', category: 'الحركة' },
  { id: '10002103', name: 'محمد احمد السيد', code: '10002103', jobTitle: 'سائق اتوبيس', hireDate: formatDate('14/12/2000'), birthDate: formatDate('26/03/1969'), category: 'الحركة' },
  { id: '10005985', name: 'مجدى حامد حسن', code: '10005985', jobTitle: 'سائق اتوبيس', hireDate: formatDate('27/06/2006'), birthDate: formatDate('31/08/1975'), phoneNumber: '01289095401', category: 'الحركة' },
  { id: '10008126', name: 'احمد ابو سريع قطب', code: '10008126', jobTitle: 'سائق اتوبيس', hireDate: formatDate('03/04/2007'), birthDate: formatDate('10/09/1969'), category: 'الحركة' },
  { id: '10015461', name: 'محمد اسماعيل فهمى', code: '10015461', jobTitle: 'سائق اتوبيس', hireDate: formatDate('21/08/2008'), birthDate: formatDate('08/05/1967'), category: 'الحركة' },
  { id: '10037053', name: 'عبد المنعم رمضان عبد المنعم', code: '10037053', jobTitle: 'سائق اتوبيس', hireDate: formatDate('10/11/2016'), birthDate: formatDate('22/07/1974'), category: 'الحركة' },
  { id: '10045220', name: 'محمد ناصر عبد الحميد', code: '10045220', jobTitle: 'سائق اتوبيس', hireDate: formatDate('17/03/2024'), birthDate: formatDate('08/05/1997'), phoneNumber: '01114896345', category: 'الحركة' },
  { id: '10045593', name: 'وليد فاروق حسين', code: '10045593', jobTitle: 'سائق اتوبيس', hireDate: formatDate('01/06/2024'), birthDate: formatDate('22/02/1978'), phoneNumber: '01144642909', category: 'الحركة' },
  { id: '10045898', name: 'محمود مصطفي عبد العال', code: '10045898', jobTitle: 'سائق اتوبيس', hireDate: formatDate('11/09/2024'), birthDate: formatDate('22/05/1977'), phoneNumber: '01012792880', category: 'الحركة' },
  { id: '10031469', name: 'محمود محمد محى', code: '10031469', jobTitle: 'مشرف حركة سيارات', hireDate: formatDate('12/11/2012'), birthDate: formatDate('14/01/1988'), category: 'مركبات' },

  // --- Group 3: Fresh ---
  { id: '10024247', name: 'حمادة محمد عبد الجليل', code: '10024247', jobTitle: 'مشرف حركة سيارات', hireDate: formatDate('26/10/2010'), birthDate: formatDate('20/02/1983'), category: 'مركبات' },
  { id: '10003712', name: 'عماد زينهم عمر', code: '10003712', jobTitle: 'مشرف حركة سيارات', hireDate: formatDate('28/06/2004'), birthDate: formatDate('23/07/1979'), category: 'مركبات' },
  { id: '10002108', name: 'ماهر احمد رمضان', code: '10002108', jobTitle: 'سائق فريش', hireDate: formatDate('14/11/2000'), birthDate: formatDate('25/09/1966'), category: 'الحركة' },
  { id: '10002822', name: 'احمد على ابراهيم', code: '10002822', jobTitle: 'سائق فريش', hireDate: formatDate('06/06/2003'), birthDate: formatDate('18/10/1969'), category: 'الحركة' },
  { id: '10003448', name: 'ياسر كرم محمود', code: '10003448', jobTitle: 'سائق فريش', hireDate: formatDate('19/04/2004'), birthDate: formatDate('27/05/1976'), category: 'الحركة' },
  { id: '10010468', name: 'فاروق نبيل فاروق', code: '10010468', jobTitle: 'سائق فريش', hireDate: formatDate('05/10/2007'), birthDate: formatDate('16/11/1982'), category: 'الحركة' },
  { id: '10011736', name: 'عبد الرحمن عثمان محمود', code: '10011736', jobTitle: 'سائق فريش', hireDate: formatDate('22/01/2008'), birthDate: formatDate('01/01/1972'), phoneNumber: '0127879429, 0011773698', category: 'الحركة' },
  { id: '10023498', name: 'ناصر نصر ابو طالب', code: '10023498', jobTitle: 'سائق فريش', hireDate: formatDate('16/09/2010'), birthDate: formatDate('10/05/1970'), category: 'الحركة' },
  { id: '10023999', name: 'محمد مصطفى عبد الله', code: '10023999', jobTitle: 'سائق فريش', hireDate: formatDate('17/10/2010'), birthDate: formatDate('10/03/1970'), category: 'الحركة' },
  { id: '10022831', name: 'احمد محمد احمد', code: '10022831', jobTitle: 'سائق فريش', hireDate: formatDate('12/08/2010'), birthDate: formatDate('02/12/1974'), category: 'الحركة' },
  { id: '10027100', name: 'زكى احمد محمد', code: '10027100', jobTitle: 'سائق فريش', hireDate: formatDate('28/04/2011'), birthDate: formatDate('10/08/1975'), category: 'الحركة' },
  { id: '10029652', name: 'عيد ابو هواش عبد الجليل', code: '10029652', jobTitle: 'سائق فريش', hireDate: formatDate('10/04/2012'), birthDate: formatDate('08/01/1970'), category: 'الحركة' },
  { id: '10031363', name: 'شرقاوي شعبان محمود', code: '10031363', jobTitle: 'سائق فريش', hireDate: formatDate('22/10/2012'), birthDate: formatDate('01/05/1989'), category: 'الحركة' },
  { id: '10033076', name: 'عادل محمد رشاد', code: '10033076', jobTitle: 'سائق فريش', hireDate: formatDate('11/07/2013'), birthDate: formatDate('09/12/1976'), phoneNumber: '01281453333', category: 'الحركة' },
  { id: '10033578', name: 'مصطفى عبد المبدىء', code: '10033578', jobTitle: 'سائق فريش', hireDate: formatDate('01/10/2013'), birthDate: formatDate('30/12/1969'), category: 'الحركة' },
  { id: '10038200', name: 'هشام محمد رشاد', code: '10038200', jobTitle: 'سائق فريش', hireDate: formatDate('05/02/2018'), birthDate: formatDate('27/02/1989'), phoneNumber: '01275319589', category: 'الحركة' },
  { id: '10039748', name: 'ايهاب قرني عبد الحميد', code: '10039748', jobTitle: 'سائق فريش', hireDate: formatDate('01/02/2019'), birthDate: formatDate('19/09/1978'), phoneNumber: '01204194046', category: 'الحركة' },
  { id: '10040640', name: 'محمود ربيع محمد', code: '10040640', jobTitle: 'سائق فريش', hireDate: formatDate('01/08/2019'), birthDate: formatDate('01/09/1987'), category: 'الحركة' },
  { id: '10041517', name: 'يسرى ابراهيم ابراهيم', code: '10041517', jobTitle: 'سائق فريش', hireDate: formatDate('09/08/2020'), birthDate: formatDate('28/07/1983'), phoneNumber: '01283324605', category: 'الحركة' },
  { id: '10041685', name: 'مصطفى ابو المجد ابراهيم', code: '10041685', jobTitle: 'سائق فريش', hireDate: formatDate('08/09/2020'), birthDate: formatDate('30/06/1967'), category: 'الحركة' },
  { id: '10042240', name: 'احمد رشدى رشيد', code: '10042240', jobTitle: 'سائق فريش', hireDate: formatDate('08/02/2021'), birthDate: formatDate('15/05/1985'), phoneNumber: '01275011154', category: 'الحركة' },
  { id: '10042286', name: 'احمد خلف احمد', code: '10042286', jobTitle: 'سائق فريش', hireDate: formatDate('11/02/2021'), birthDate: formatDate('08/10/1979'), phoneNumber: '01212067253', category: 'الحركة' },
  { id: '10043744', name: 'احمد سيد محمد', code: '10043744', jobTitle: 'سائق فريش', hireDate: formatDate('01/11/2022'), birthDate: formatDate('13/03/1989'), phoneNumber: '01282157651', category: 'الحركة' },
  { id: '10043360', name: 'مصعب عيد بدر', code: '10043360', jobTitle: 'سائق فريش', hireDate: formatDate('20/07/2022'), birthDate: formatDate('07/08/1993'), phoneNumber: '01282157519', category: 'الحركة' },
  { id: '10044104', name: 'محمود اسماعيل صادق', code: '10044104', jobTitle: 'سائق فريش', hireDate: formatDate('01/02/2023'), birthDate: formatDate('15/07/1994'), phoneNumber: '0127698180', category: 'الحركة' },
  { id: '10044544', name: 'بلال محمد شاكر', code: '10044544', jobTitle: 'سائق فريش', hireDate: formatDate('13/09/2023'), birthDate: formatDate('15/02/1983'), category: 'الحركة' },
  { id: '10045758', name: 'عمرو عادل فاروق', code: '10045758', jobTitle: 'سائق فريش', hireDate: formatDate('01/08/2024'), birthDate: formatDate('01/01/1997'), phoneNumber: '01125307756', category: 'الحركة' },
  { id: '10045760', name: 'عادل احمد عبدالرحيم', code: '10045760', jobTitle: 'سائق فريش', hireDate: formatDate('05/02/2024'), birthDate: formatDate('04/02/1979'), phoneNumber: '01144277077', category: 'الحركة' },
  { id: '10046813', name: 'رجب مصطفى حسين مصطفى', code: '10046813', jobTitle: 'سائق فريش', hireDate: formatDate('09/09/2025'), birthDate: formatDate('05/03/1989'), category: 'الحركة' },
  { id: '10046829', name: 'رجب محمد ديب خميس', code: '10046829', jobTitle: 'سائق فريش', hireDate: formatDate('16/09/2025'), birthDate: formatDate('12/12/1973'), phoneNumber: '01068054011', category: 'الحركة' },
  { id: '10046887', name: 'محمد عبد الله فتحى محمد احمد', code: '10046887', jobTitle: 'سائق فريش', hireDate: formatDate('06/10/2025'), birthDate: formatDate('01/11/1989'), phoneNumber: '1210705116, 1155483609', category: 'الحركة' },
  { id: '10046938', name: 'رضا ابراهيم السيد حموده', code: '10046938', jobTitle: 'سائق فريش', hireDate: formatDate('04/11/2025'), birthDate: formatDate('27/11/1993'), phoneNumber: '01001805901', category: 'الحركة' },
  { id: '10030781', name: 'عبد القادر محمد حسين', code: '10030781', jobTitle: 'سائق فريش', hireDate: formatDate('06/12/2025'), birthDate: formatDate('27/01/1980'), category: 'الحركة' },
  
  // --- Group 4: Washers ---
  { id: '10003601', name: 'عيد رشاد لملوم', code: '10003601', jobTitle: 'عامل غسيل سيارات', hireDate: formatDate('24/05/2004'), birthDate: formatDate('03/08/1973'), phoneNumber: '01146552775', category: 'مركبات' },
  { id: '10013900', name: 'رجب محمد محمد', code: '10013900', jobTitle: 'عامل غسيل سيارات', hireDate: formatDate('26/06/2008'), birthDate: formatDate('11/12/1972'), category: 'مركبات' },
  { id: '10015678', name: 'شريف عبد الحميد عبد الجواد', code: '10015678', jobTitle: 'عامل غسيل سيارات', hireDate: formatDate('05/11/2008'), birthDate: formatDate('03/03/1976'), phoneNumber: '01224936898', category: 'مركبات' },
  { id: '10018577', name: 'جابر عيسى محمد', code: '10018577', jobTitle: 'عامل غسيل سيارات', hireDate: formatDate('04/11/2009'), birthDate: formatDate('21/03/1981'), phoneNumber: '01155223911', category: 'مركبات' },
  { id: '10042565', name: 'ممدوح خالد راشد', code: '10042565', jobTitle: 'عامل غسيل سيارات', hireDate: formatDate('01/06/2021'), birthDate: formatDate('19/08/1995'), phoneNumber: '01211038586', category: 'مركبات' },
  { id: '10041098', name: 'علي محمد محمد', code: '10041098', jobTitle: 'عامل غسيل سيارات', hireDate: formatDate('01/03/2020'), birthDate: formatDate('06/06/1986'), category: 'مركبات' },
];
