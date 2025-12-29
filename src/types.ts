export interface Employee {
  id: string;
  name: string;
  code: string;
  jobTitle: string;
  category?: string;
  // New profile fields
  phoneNumber?: string;
  hireDate?: string; // YYYY-MM-DD
  birthDate?: string; // YYYY-MM-DD
  photoUrl?: string;
}

export type AttendanceStatus = 
  // Green Group
  | 'work'              // التمام
  | 'mission_saidi'     // ماموريه الصعيد
  | 'mission_aswan1'    // ماموريه اسوان ١
  | 'mission_aswan2'    // ماموريه اسوان 2
  
  // Blue Group
  | 'rest_allowance'    // بدل راحة
  | 'shift_allowance'   // بدل تطبيق
  | 'holiday_allowance' // بدل عيد
  
  // Yellow Group
  | 'annual'            // سنوي
  
  // Black Group
  | 'sick'              // مرضي
  | 'injury'            // اصابه عمل
  
  // Red Group
  | 'absent'            // غياب
  | 'absent_with_perm'  // غياب باذن
  | 'penalty'           // جزاء

  // Standard (Gray - Automatic Fridays)
  | 'rest'; 

export interface DailyStatus {
  dateStr: string; // ISO date string YYYY-MM-DD
  status: AttendanceStatus;
  note?: string;
}

export interface AttendanceRecord {
  employeeId: string;
  statuses: Record<string, DailyStatus>; // Keyed by dateStr
}
