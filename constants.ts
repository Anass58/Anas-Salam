import type { HealthData } from './types';

export const healthData: HealthData = {
  'إب': {
    name: 'إب',
    data: [
      { indicator: 'الأسرة', '2022': 5.1, '2023': 5.2, change: '+0.1' },
      { indicator: 'الممرضين', '2022': 3.3, '2023': 1.1, change: '-2.2' },
      { indicator: 'الأطباء', '2022': 0.6, '2023': 0.2, change: '-0.4' },
      { indicator: 'الاختصاصيين', '2022': 0.4, '2023': 0.3, change: '--0.1' }
    ]
  },
  'أمانة العاصمة': {
    name: 'أمانة العاصمة',
    data: [
      { indicator: 'الأسرة', '2022': 6.7, '2023': 5.6, change: '-1.1' },
      { indicator: 'الممرضين', '2022': 9.8, '2023': 5.1, change: '-4.7' },
      { indicator: 'الأطباء', '2022': 2.7, '2023': 3.6, change: '+0.9' },
      { indicator: 'الاختصاصيين', '2022': 2.8, '2023': 2.0, change: '-0.8' }
    ]
  },
  'تعز': {
    name: 'تعز',
    data: [
      { indicator: 'الأسرة', '2022': 2.3, '2023': 1.2, change: '-1.1' },
      { indicator: 'الممرضين', '2022': 1.1, '2023': 0.4, change: '-0.7' },
      { indicator: 'الأطباء', '2022': 0.4, '2023': 0.2, change: '-0.2' },
      { indicator: 'الاختصاصيين', '2022': 0.1, '2023': 0.1, change: '0.0' }
    ]
  },
  'الحديدة': {
    name: 'الحديدة',
    data: [
      { indicator: 'الأسرة', '2022': 6.1, '2023': 5.4, change: '-0.7' },
      { indicator: 'الممرضين', '2022': 3.9, '2023': 2.0, change: '-1.9' },
      { indicator: 'الأطباء', '2022': 0.4, '2023': 0.4, change: '0.0' },
      { indicator: 'الاختصاصيين', '2022': 2.5, '2023': 0.1, change: '-2.4' }
    ]
  },
  'ذمار': {
    name: 'ذمار',
    data: [
      { indicator: 'الأسرة', '2022': 4.0, '2023': 4.2, change: '+0.2' },
      { indicator: 'الممرضين', '2022': 2.8, '2023': 3.1, change: '+0.3' },
      { indicator: 'الأطباء', '2022': 0.7, '2023': 0.9, change: '+0.2' },
      { indicator: 'الاختصاصيين', '2022': 0.4, '2023': 0.4, change: '0.0' }
    ]
  },
  'صنعاء': {
    name: 'صنعاء',
    data: [
      { indicator: 'الأسرة', '2022': 3.9, '2023': 5.0, change: '+1.1' },
      { indicator: 'الممرضين', '2022': 3.8, '2023': 4.1, change: '+0.3' },
      { indicator: 'الأطباء', '2022': 0.7, '2023': 0.7, change: '0.0' },
      { indicator: 'الاختصاصيين', '2022': 0.3, '2023': 0.2, change: '-0.1' }
    ]
  }
};

export const governorateKeys = Object.keys(healthData);

// Data from user-provided code block
export const establishmentsData: HealthData = {
  'إب': {
    name: 'إب',
    data: [
      { indicator: 'المستشفيات', public2022: 150, public2023: 235, private2022: 800, private2023: 881, publicChange: '+85', privateChange: '+81' },
      { indicator: 'المراكز الصحية', public2022: 392, public2023: 0, private2022: 602, private2023: 612, publicChange: '-392', privateChange: '+10' },
      { indicator: 'عيادات الأسنان', public2022: 0, public2023: 0, private2022: 176, private2023: 151, publicChange: '0', privateChange: '-25' },
      { indicator: 'المختبرات', public2022: 0, public2023: 0, private2022: 216, private2023: 192, publicChange: '0', privateChange: '-24' },
      { indicator: 'وحدات الرعاية الأولية', public2022: 9, public2023: 9, private2022: 455, private2023: 345, publicChange: '0', privateChange: '-110' },
      { indicator: 'إجمالي المنشآت', public2022: 1643, public2023: 1643, private2022: 2489, private2023: 2498, publicChange: '0', privateChange: '+9' }
    ]
  },
  'أمانة العاصمة': {
    name: 'أمانة العاصمة',
    data: [
      { indicator: 'المستشفيات', public2022: 38, public2023: 32, private2022: 155, private2023: 106, publicChange: '-6', privateChange: '-49' },
      { indicator: 'المراكز الصحية', public2022: 80, public2023: 73, private2022: 1944, private2023: 2051, publicChange: '-7', privateChange: '+107' },
      { indicator: 'عيادات الأسنان', public2022: 0, public2023: 0, private2022: 155, private2023: 198, publicChange: '0', privateChange: '+43' },
      { indicator: 'المختبرات', public2022: 0, public2023: 0, private2022: 379, private2023: 374, publicChange: '0', privateChange: '-5' },
      { indicator: 'وحدات الرعاية الأولية', public2022: 6, public2023: 6, private2022: 0, private2023: 0, publicChange: '0', privateChange: '0' },
      { indicator: 'إجمالي المنشآت', public2022: 2728, public2023: 2332, private2022: 2757, private2023: 2835, publicChange: '-396', privateChange: '+78' }
    ]
  },
  'تعز': {
    name: 'تعز',
    data: [
      { indicator: 'المستشفيات', public2022: 98, public2023: 195, private2022: 444, private2023: 444, publicChange: '+97', privateChange: '0' },
      { indicator: 'المراكز الصحية', public2022: 241, public2023: 14, private2022: 88, private2023: 88, publicChange: '-227', privateChange: '0' },
      { indicator: 'عيادات الأسنان', public2022: 0, public2023: 0, private2022: 31, private2023: 31, publicChange: '0', privateChange: '0' },
      { indicator: 'المختبرات', public2022: 0, public2023: 0, private2022: 64, private2023: 64, publicChange: '0', privateChange: '0' },
      { indicator: 'وحدات الرعاية الأولية', public2022: 11, public2023: 14, private2022: 84, private2023: 84, publicChange: '+3', privateChange: '0' },
      { indicator: 'إجمالي المنشآت', public2022: 758, public2023: 1987, private2022: 731, private2023: 731, publicChange: '+1229', privateChange: '0' }
    ]
  },
  'الحديدة': {
    name: 'الحديدة',
    data: [
      { indicator: 'المستشفيات', public2022: 65, public2023: 81, private2022: 588, private2023: 0, publicChange: '+16', privateChange: '-588' },
      { indicator: 'المراكز الصحية', public2022: 457, public2023: 4, private2022: 0, private2023: 0, publicChange: '-453', privateChange: '0' },
      { indicator: 'عيادات الأسنان', public2022: 0, public2023: 0, private2022: 212, private2023: 256, publicChange: '0', privateChange: '+44' },
      { indicator: 'المختبرات', public2022: 0, public2023: 0, private2022: 52, private2023: 52, publicChange: '0', privateChange: '0' },
      { indicator: 'وحدات الرعاية الأولية', public2022: 17, public2023: 16, private2022: 46, private2023: 51, publicChange: '-1', privateChange: '+5' },
      { indicator: 'إجمالي المنشآت', public2022: 1502, public2023: 2019, private2022: 946, private2023: 365, publicChange: '+517', privateChange: '-581' }
    ]
  },
  'ذمار': {
    name: 'ذمار',
    data: [
      { indicator: 'المستشفيات', public2022: 93, public2023: 106, private2022: 280, private2023: 286, publicChange: '+13', privateChange: '+6' },
      { indicator: 'المراكز الصحية', public2022: 404, public2023: 2, private2022: 243, private2023: 288, publicChange: '-402', privateChange: '+45' },
      { indicator: 'عيادات الأسنان', public2022: 0, public2023: 0, private2022: 119, private2023: 130, publicChange: '0', privateChange: '+11' },
      { indicator: 'المختبرات', public2022: 0, public2023: 0, private2022: 51, private2023: 52, publicChange: '0', privateChange: '+1' },
      { indicator: 'وحدات الرعاية الأولية', public2022: 16, public2023: 16, private2022: 45, private2023: 54, publicChange: '0', privateChange: '+9' },
      { indicator: 'إجمالي المنشآت', public2022: 916, public2023: 938, private2022: 790, private2023: 848, publicChange: '+22', privateChange: '+58' }
    ]
  },
  'صنعاء': {
    name: 'صنعاء',
    data: [
      { indicator: 'المستشفيات', public2022: 95, public2023: 100, private2022: 429, private2023: 370, publicChange: '+5', privateChange: '-59' },
      { indicator: 'المراكز الصحية', public2022: 300, public2023: 3, private2022: 185, private2023: 209, publicChange: '-297', privateChange: '+24' },
      { indicator: 'عيادات الأسنان', public2022: 0, public2023: 0, private2022: 67, private2023: 67, publicChange: '0', privateChange: '0' },
      { indicator: 'المختبرات', public2022: 0, public2023: 0, private2022: 101, private2023: 11, publicChange: '0', privateChange: '-90' },
      { indicator: 'وحدات الرعاية الأولية', public2022: 10, public2023: 10, private2022: 61, private2023: 61, publicChange: '0', privateChange: '0' },
      { indicator: 'إجمالي المنشآت', public2022: 717, public2023: 628, private2022: 874, private2023: 738, publicChange: '-89', privateChange: '-136' }
    ]
  }
};

export const establishmentGovernorateKeys = Object.keys(establishmentsData);
