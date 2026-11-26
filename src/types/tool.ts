export type CategoryId = 'calculators' | 'students' | 'business' | 'social-media' | 'text-tools';

export type SubcategoryId =
  // Calculators (5)
  | 'Money & Finance'
  | 'Math & Numbers'
  | 'Date & Time'
  | 'Everyday & Measurement'
  | 'Health & Fitness'
  // Student Tools (3)
  | 'Grades & Marks'
  | 'Attendance & Academics'
  | 'Study & Productivity'
  // Business Tools (3)
  | 'Invoices & Documents'
  | 'Pricing & Profit'
  | 'Business Finance & Tax'
  // Social & Image Tools (3)
  | 'Social Media Tools'
  | 'Image Editing'
  | 'Image Optimization'
  // Text & Developer Tools (3)
  | 'Text Analysis & Formatting'
  | 'Text Cleaning & Conversion'
  | 'Developer Tools';

export type ToolStatus = 'published' | 'development' | 'planned';

export interface ToolItem {
  id: string;
  name: string;
  category: CategoryId;
  subcategory: SubcategoryId;
  description: string;
  keywords: string[];
  path: string;
  iconName: string;
  status: ToolStatus;
  featured?: boolean;
  popular?: boolean;
  formula?: string;
  faq?: Array<{ q: string; a: string }>;
  example?: string;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  path: string;
  description: string;
  iconName: string;
  accentColor: string;
  subcategories: SubcategoryId[];
}
