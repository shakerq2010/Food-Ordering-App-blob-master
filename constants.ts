
import type { Category, MenuItem } from './types';

// هذا الملف مخصص لتعديل بيانات المطعم بسهولة
// يمكنك تغيير الفئات والأطباق هنا

// أولاً: قائمة الفئات (الأقسام) في المطعم
export const CATEGORIES: Category[] = [
  { id: 'all', name: 'الكل' },
  { id: 'appetizers', name: 'المقبلات' },
  { id: 'main-courses', name: 'الأطباق الرئيسية' },
  { id: 'desserts', name: 'الحلويات' },
  { id: 'drinks', name: 'المشروبات' },
];

// ثانياً: قائمة الوجبات والأطباق
// قم بإضافة أو تعديل الأطباق في هذه القائمة
// تأكد من أن 'category' لكل طبق يطابق 'id' إحدى الفئات أعلاه
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: 'حمص باللحمة',
    description: 'حمص كريمي بالطحينة مع قطع لحم غنم طرية وصنوبر محمص.',
    price: 25.00,
    image: 'https://picsum.photos/seed/hummus/400/300',
    category: 'appetizers',
  },
  {
    id: 2,
    name: 'تبولة',
    description: 'سلطة منعشة من البقدونس المفروم، الطماطم، النعناع، البرغل، مع صلصة الليمون وزيت الزيتون.',
    price: 18.00,
    image: 'https://picsum.photos/seed/tabbouleh/400/300',
    category: 'appetizers',
  },
  {
    id: 3,
    name: 'كبة مقلية',
    description: 'كرات من البرغل واللحم المفروم محشوة باللحم والصنوبر ومقلية حتى تصبح ذهبية.',
    price: 22.00,
    image: 'https://picsum.photos/seed/kibbeh/400/300',
    category: 'appetizers',
  },
  {
    id: 4,
    name: 'مشاوي مشكلة',
    description: 'تشكيلة فاخرة من كباب اللحم، شيش طاووق، وكباب دجاج، تقدم مع بطاطا مقلية وصلصة الثوم.',
    price: 75.00,
    image: 'https://picsum.photos/seed/grill/400/300',
    category: 'main-courses',
  },
  {
    id: 5,
    name: 'مندي دجاج',
    description: 'طبق أرز شهي مع دجاج مبهر ومدخن، مطبوخ ببطء في حفرة خاصة.',
    price: 60.00,
    image: 'https://picsum.photos/seed/mandi/400/300',
    category: 'main-courses',
  },
  {
    id: 6,
    name: 'مسخن رول',
    description: 'لفائف من خبز الصاج محشوة بالدجاج المتبل بالسماق والبصل المكرمل.',
    price: 45.00,
    image: 'https://picsum.photos/seed/musakhan/400/300',
    category: 'main-courses',
  },
   {
    id: 7,
    name: 'كنافة نابلسية',
    description: 'طبقة من العجين الناعم أو الخشن مع جبنة عكاوية حلوة، مغطاة بالقطر والفستق الحلبي.',
    price: 30.00,
    image: 'https://picsum.photos/seed/kunafa/400/300',
    category: 'desserts',
  },
  {
    id: 8,
    name: 'أم علي',
    description: 'حلوى مصرية تقليدية من الخبز، الحليب، القشطة، والمكسرات، تقدم ساخنة.',
    price: 28.00,
    image: 'https://picsum.photos/seed/omali/400/300',
    category: 'desserts',
  },
   {
    id: 9,
    name: 'عصير ليمون بالنعناع',
    description: 'مشروب منعش ومثالي لأيام الصيف الحارة.',
    price: 15.00,
    image: 'https://picsum.photos/seed/lemonade/400/300',
    category: 'drinks',
  },
  {
    id: 10,
    name: 'قهوة عربية',
    description: 'قهوة تقليدية غنية بالهيل تقدم في فنجان صغير.',
    price: 12.00,
    image: 'https://picsum.photos/seed/coffee/400/300',
    category: 'drinks',
  },
];
