export type CategoryId = 'calculators' | 'students' | 'business' | 'social-media' | 'text-tools';

export type SubcategoryId = 
  // Calculators
  | 'Financial'
  | 'Mathematics'
  | 'Everyday'
  | 'Health'
  | 'Converters'
  // Student
  | 'Academic'
  | 'Attendance'
  | 'Study Planning'
  // Business
  | 'Invoices & Receipts'
  | 'Estimates & Quotes'
  | 'Business Finance'
  // Social Media
  | 'Social Media Sizes'
  | 'Image Utilities'
  // Text
  | 'Counters'
  | 'Case & Formatting'
  | 'Encoding & Dev'
  | 'Generators';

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
