import { Component, computed, signal, effect } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EMPLOYEES } from './data';
import { AttendanceStatus, Employee } from './types';
import * as XLSX from 'xlsx';

type ViewMode = 'LIST' | 'DETAILS';

interface StatusOption {
  value: AttendanceStatus;
  label: string;
  colorClass: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: []
})
export class AppComponent {
  // Config
  readonly totalAnnualLeave = 21;

  // Signals for state
  employees = signal<Employee[]>(EMPLOYEES);
  currentDate = signal(new Date(2026, 0, 1)); // Default to Jan 2026
  
  // View State
  viewMode = signal<ViewMode>('LIST');
  selectedEmployee = signal<Employee | null>(null);

  // Editing State for Grid
  editingCell = signal<{ empId: string, dateKey: string } | null>(null);
  isHandlingManualEntry = signal(false);

  // Modal State
  isModalOpen = signal(false);
  modalMode = signal<'ADD' | 'EDIT'>('ADD');
  employeeForm = signal<Partial<Employee>>({});
  
  // Fake "Backend" storage for statuses
  attendanceData = signal<Record<string, Record<string, string>>>({});

  // UI Toggles & Filters
  showSummaryColumns = signal(true);
  nameFilter = signal('');
  codeFilter = signal('');
  categoryFilter = signal('ALL');
  jobTitleFilter = signal('ALL');
  sortBy = signal('default');
  sortDirection = signal<'asc' | 'desc'>('asc');


  // Status Configuration
  readonly statusOptions: StatusOption[] = [
    // Standard Work (White)
    { value: 'work', label: 'منتظم', colorClass: 'bg-white text-gray-900' },

    // Green Group (Missions)
    { value: 'mission_saidi', label: 'ماموريه الصعيد', colorClass: 'bg-green-600 text-white' },
    { value: 'mission_aswan1', label: 'ماموريه اسوان ١', colorClass: 'bg-green-600 text-white' },
    { value: 'mission_aswan2', label: 'ماموريه اسوان 2', colorClass: 'bg-green-600 text-white' },
    
    // Blue Group
    { value: 'rest_allowance', label: 'بدل راحة', colorClass: 'bg-blue-600 text-white' },
    { value: 'shift_allowance', label: 'بدل تطبيق', colorClass: 'bg-blue-600 text-white' },
    { value: 'holiday_allowance', label: 'بدل عيد', colorClass: 'bg-blue-600 text-white' },

    // Yellow Group
    { value: 'annual', label: 'سنوي', colorClass: 'bg-yellow-400 text-yellow-900' },

    // Black Group
    { value: 'sick', label: 'مرضي', colorClass: 'bg-black text-white' },
    { value: 'injury', label: 'اصابه عمل', colorClass: 'bg-black text-white' },

    // Red Group
    { value: 'absent', label: 'غياب', colorClass: 'bg-red-600 text-white' },
    { value: 'absent_with_perm', label: 'غياب باذن', colorClass: 'bg-red-600 text-white' },
    { value: 'penalty', label: 'جزاء', colorClass: 'bg-red-600 text-white' },

    // Standard Weekend (System Gray)
    { value: 'rest', label: 'راحة', colorClass: 'bg-gray-200 text-gray-700' },
  ];

  constructor() {
    this.seedInitialData();
  }

  seedInitialData() {
    const data: Record<string, Record<string, string>> = {};
    const randomChoices: AttendanceStatus[] = ['work', 'work', 'work', 'work', 'mission_saidi', 'rest_allowance', 'annual', 'sick', 'absent', 'penalty'];
    
    const updatedEmployees = this.employees().map(emp => {
      if (!emp.photoUrl) emp.photoUrl = `https://picsum.photos/seed/${emp.id}/200/200`;
      
      data[emp.id] = {};
      return emp;
    });

    this.employees.set(updatedEmployees);

    const year = 2026;
    for (let month = 0; month < 12; month++) {
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      for (let i = 1; i <= daysInMonth; i++) {
        const date = new Date(year, month, i);
        const isFriday = date.getDay() === 5;
        const dateKey = this.formatDateKey(date);
        
        updatedEmployees.forEach(emp => {
           const randomStatus = Math.random() > 0.3 ? 'work' : randomChoices[Math.floor(Math.random() * randomChoices.length)];
           data[emp.id][dateKey] = isFriday ? 'rest' : randomStatus;
        });
      }
    }
    this.attendanceData.set(data);
  }

  // --- View Navigation ---
  openDetails(emp: Employee) {
    this.selectedEmployee.set(emp);
    this.viewMode.set('DETAILS');
  }

  backToList() {
    this.selectedEmployee.set(null);
    this.viewMode.set('LIST');
  }

  // --- CRUD Operations ---
  openAddModal() {
    this.modalMode.set('ADD');
    this.employeeForm.set({
      id: Math.floor(Math.random() * 100000000).toString(),
      name: '',
      code: '',
      jobTitle: 'سائق',
      category: 'الحركة',
      phoneNumber: '',
      hireDate: '',
      birthDate: ''
    });
    this.isModalOpen.set(true);
  }

  openEditModal(emp: Employee, event: Event) {
    event.stopPropagation();
    this.modalMode.set('EDIT');
    this.employeeForm.set({ ...emp });
    this.isModalOpen.set(true);
  }

  deleteEmployee(empId: string, event: Event) {
    event.stopPropagation();
    if (confirm('هل أنت متأكد من حذف هذا السائق؟')) {
      this.employees.update(list => list.filter(e => e.id !== empId));
    }
  }

  saveEmployee() {
    const form = this.employeeForm();
    if (!form.name || !form.code) return;

    if (this.modalMode() === 'ADD') {
      const newEmp = form as Employee;
      if (!newEmp.photoUrl) newEmp.photoUrl = `https://picsum.photos/seed/${newEmp.id}/200/200`;
      this.employees.update(list => [newEmp, ...list]);
      const currentData = this.attendanceData();
      this.attendanceData.set({ ...currentData, [newEmp.id]: {} });
    } else {
      this.employees.update(list => list.map(e => e.id === form.id ? (form as Employee) : e));
      if (this.selectedEmployee()?.id === form.id) {
        this.selectedEmployee.set(form as Employee);
      }
    }
    this.closeModal();
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.employeeForm.update(form => ({...form, photoUrl: e.target?.result as string }));
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  // --- Stats & Helpers ---
  isSupervisor(emp: Employee): boolean {
    return emp.jobTitle.includes('مشرف') || emp.jobTitle.includes('رئيس قسم');
  }

  calculateAge(birthDateStr?: string): number {
    if (!birthDateStr) return 0;
    const birth = new Date(birthDateStr);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  }

  calculateServiceDuration(hireDateStr?: string): string {
    if (!hireDateStr) return 'غير محدد';
    const hireDate = new Date(hireDateStr);
    const today = new Date();
    
    let years = today.getFullYear() - hireDate.getFullYear();
    let months = today.getMonth() - hireDate.getMonth();
    
    if (months < 0 || (months === 0 && today.getDate() < hireDate.getDate())) {
      years--;
      months += 12;
    }

    if (years < 0) return 'تاريخ خاطئ';
    if (years === 0 && months === 0) return 'أقل من شهر';
    
    const parts = [];
    if (years > 0) parts.push(`${years} سنة`);
    if (months > 0) parts.push(`${months} شهر`);
    
    return parts.join(' و ');
  }

  calculateTimeToRetirement(birthDateStr?: string): string {
    if (!birthDateStr) return 'غير محدد';
    const birthDate = new Date(birthDateStr);
    const today = new Date();
    
    const retirementDate = new Date(birthDate.getFullYear() + 60, birthDate.getMonth(), birthDate.getDate());
  
    if (today >= retirementDate) {
      return 'متقاعد';
    }
  
    let years = retirementDate.getFullYear() - today.getFullYear();
    let months = retirementDate.getMonth() - today.getMonth();
  
    if (months < 0 || (months === 0 && retirementDate.getDate() < today.getDate())) {
      years--;
      months += 12;
    }
    
    if (years < 0) return 'متقاعد';
  
    const parts = [];
    if (years > 0) parts.push(`${years} سنة`);
    if (months > 0) parts.push(`${months} شهر`);
    
    return parts.length > 0 ? parts.join(' و ') : 'أقل من شهر';
  }

  yearlyStats = computed(() => {
    const statsMap = new Map<string, { annualUsed: number, holidayAllowance: number, absentDays: number, penalties: number, workAndMissions: number, otherAllowances: number, absentWithPermission: number, sickAndInjury: number }>();
    const year = this.currentDate().getFullYear().toString();
    const data = this.attendanceData();

    this.employees().forEach(emp => {
      const records = data[emp.id] || {};
      const stats = { annualUsed: 0, holidayAllowance: 0, absentDays: 0, penalties: 0, workAndMissions: 0, otherAllowances: 0, absentWithPermission: 0, sickAndInjury: 0 };
      
      Object.entries(records).forEach(([dateKey, statusValue]) => {
        const status = statusValue as string;
        if (dateKey.startsWith(year)) {
          if (status === 'annual') stats.annualUsed++;
          else if (status === 'holiday_allowance') stats.holidayAllowance++;
          else if (status === 'absent') stats.absentDays++;
          else if (status === 'absent_with_perm') stats.absentWithPermission++;
          else if (status === 'penalty') stats.penalties++;
          else if (status === 'work' || status.startsWith('mission')) stats.workAndMissions++;
          else if (status === 'rest_allowance' || status === 'shift_allowance') stats.otherAllowances++;
          else if (status === 'sick' || status === 'injury') stats.sickAndInjury++;
        }
      });
      statsMap.set(emp.id, stats);
    });

    return statsMap;
  });

  getYearlyStats(empId: string) {
    return this.yearlyStats().get(empId) || { annualUsed: 0, holidayAllowance: 0, absentDays: 0, penalties: 0, workAndMissions: 0, otherAllowances: 0, absentWithPermission: 0, sickAndInjury: 0 };
  }

  employeeYearlySummaryByMonth = computed(() => {
    const emp = this.selectedEmployee();
    if (!emp) return null;

    const records = this.attendanceData()[emp.id] || {};
    const year = this.currentDate().getFullYear();
    
    const months = Array.from({ length: 12 }, (_, i) => ({
      monthName: new Date(year, i).toLocaleString('ar-EG', { month: 'long' }),
      work: 0,
      missions: 0,
      annual: 0,
      sick: 0,
      absent: 0,
      penalty: 0,
      allowances: 0,
      holidayAllowance: 0
    }));

    Object.entries(records).forEach(([dateStr, statusValue]) => {
      const date = new Date(dateStr);
      const status = statusValue as string;
      if (date.getFullYear() === year) {
        const monthIndex = date.getMonth();

        if (status === 'work') months[monthIndex].work++;
        else if (status.startsWith('mission')) months[monthIndex].missions++;
        else if (status === 'annual') months[monthIndex].annual++;
        else if (status === 'sick' || status === 'injury') months[monthIndex].sick++;
        else if (status.startsWith('absent')) months[monthIndex].absent++;
        else if (status === 'penalty') months[monthIndex].penalty++;
        else if (status === 'holiday_allowance') months[monthIndex].holidayAllowance++;
        else if (status.endsWith('_allowance')) months[monthIndex].allowances++;
      }
    });

    return months;
  });

  daysInMonth = computed(() => {
    const year = this.currentDate().getFullYear();
    const month = this.currentDate().getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    
    return Array.from({ length: days }, (_, i) => {
      const date = new Date(year, month, i + 1);
      return {
        date,
        dayName: new Intl.DateTimeFormat('ar-EG', { weekday: 'short' }).format(date),
        dayNumber: i + 1,
        fullDateStr: this.formatDateKey(date),
        isWeekend: date.getDay() === 5 // Friday in Egypt
      };
    });
  });
  
  sortedEmployees = computed(() => {
    const employees = this.employees();
    const sortKey = this.sortBy();
    const direction = this.sortDirection() === 'asc' ? 1 : -1;

    if (sortKey === 'default') {
      return employees; // Return original array to preserve the custom order from data.ts
    }

    return [...employees].sort((a, b) => { // Use spread to create a new array for sorting
      const valA = a[sortKey as keyof Employee] ?? '';
      const valB = b[sortKey as keyof Employee] ?? '';
      if (typeof valA === 'string' && typeof valB === 'string') {
        return valA.localeCompare(valB) * direction;
      }
      return (valA < valB ? -1 : 1) * direction;
    });
  });


  filteredEmployees = computed(() => {
    const nameQ = this.nameFilter().toLowerCase();
    const codeQ = this.codeFilter().toLowerCase();
    const cat = this.categoryFilter();
    const job = this.jobTitleFilter();
    
    return this.sortedEmployees().filter(emp => {
      const nameMatch = !nameQ || emp.name.toLowerCase().includes(nameQ);
      const codeMatch = !codeQ || emp.code.toLowerCase().includes(codeQ);
      const catMatch = cat === 'ALL' || emp.category === cat;
      const jobMatch = job === 'ALL' || emp.jobTitle === job;
      return nameMatch && codeMatch && catMatch && jobMatch;
    });
  });

  jobTitles = computed(() => {
    const jobs = new Set(this.employees().map(e => e.jobTitle));
    return ['ALL', ...Array.from(jobs)];
  });

  categories = computed(() => {
    const cats = new Set(this.employees().map(e => e.category).filter(Boolean) as string[]);
    return ['ALL', ...Array.from(cats)];
  });

  prevMonth() {
    this.currentDate.update(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  }

  nextMonth() {
    this.currentDate.update(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));
  }

  // --- Grid Editing Logic ---
  startEditing(empId: string, dateKey: string) {
    this.editingCell.set({ empId, dateKey });
  }

  stopEditing() {
    this.editingCell.set(null);
  }

  handleBlur() {
    if (!this.isHandlingManualEntry()) {
      this.stopEditing();
    }
  }

  handleStatusChange(empId: string, dateKey: string, event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const selectedValue = selectElement.value;

    const updateValue = (newValue: string | null) => {
      if (newValue !== null && newValue.trim() !== '') {
        this.attendanceData.update(currentData => {
          const empData = currentData[empId] || {};
          return {
            ...currentData,
            [empId]: { ...empData, [dateKey]: newValue.trim() }
          };
        });
      }
      this.stopEditing();
    };

    if (selectedValue === '_MANUAL_') {
      this.isHandlingManualEntry.set(true);
      setTimeout(() => {
        const currentValue = this.getStatus(empId, dateKey);
        const promptValue = this.isStandardStatus(currentValue) ? '' : currentValue;
        const manualValue = prompt('ادخل الحالة يدوياً:', promptValue);
        updateValue(manualValue);
        this.isHandlingManualEntry.set(false);
      }, 10);
    } else {
      updateValue(selectedValue);
    }
  }

  isStandardStatus(status: string): boolean {
    return this.statusOptions.some(o => o.value === status);
  }

  getStatus(empId: string, dateKey: string): string {
    return this.attendanceData()[empId]?.[dateKey] || 'work';
  }

  getStatusLabel(status: string): string {
    return this.statusOptions.find(o => o.value === status)?.label || status;
  }

  getStatusClass(status: string): string {
    const option = this.statusOptions.find(o => o.value === status);
    return option ? option.colorClass : 'bg-purple-200 text-purple-800 border-purple-300';
  }

  formatDateKey(date: Date): string {
    const y = date.getFullYear();
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const d = date.getDate().toString().padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  async exportToExcel() {
    const year = this.currentDate().getFullYear();
    const headers = ['م', 'الاسم', 'الكود', 'الوظيفة', 'تاريخ التعيين', 'رقم الهاتف'];
    const start = new Date(year, 0, 1);
    const end = new Date(year, 11, 31);
    const dateKeys: string[] = [];

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
       const dateStr = this.formatDateKey(d);
       headers.push(dateStr);
       dateKeys.push(dateStr);
    }

    const rows = this.employees().map((emp, index) => {
      const rowData: any[] = [
        index + 1,
        emp.name,
        emp.code,
        emp.jobTitle,
        emp.hireDate,
        emp.phoneNumber
      ];
      dateKeys.forEach(key => {
        const status = this.getStatus(emp.id, key);
        rowData.push(this.getStatusLabel(status));
      });
      return rowData;
    });

    const worksheetData = [headers, ...rows];
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(worksheetData);
    XLSX.utils.book_append_sheet(wb, ws, `سجل ${year}`);
    XLSX.writeFile(wb, `attendance_report_${year}.xlsx`);
  }

  toggleSummaryColumns() {
    this.showSummaryColumns.update(v => !v);
  }

  setSortBy(event: Event) {
    this.sortBy.set((event.target as HTMLSelectElement).value);
  }

  toggleSortDirection() {
    this.sortDirection.update(d => d === 'asc' ? 'desc' : 'asc');
  }
}
