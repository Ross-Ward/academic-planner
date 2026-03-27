export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'lecturer' | 'superadmin';
  department?: string;
  supervisor?: string;
  students?: string[];
  avatar?: string;
  createdAt: Date;
  lastLogin: Date;
  hasUploadedRequirements?: boolean;
  requirementsData?: {
    title: string;
    abstract: string;
    objectives: string[];
    researchQuestions: string[];
    supervisor: string;
    methodology: string;
    deliverables: string[];
    timeline: string;
  };
}

export interface Session {
  user: User;
  token: string;
  expiresAt: Date;
}

// Mock user data
const users: User[] = [
  {
    id: "1",
    name: "Rúnda",
    email: "runda@university.edu",
    role: "student",
    department: "Computer Science",
    supervisor: "Dr. Snow",
    createdAt: new Date("2024-01-15"),
    lastLogin: new Date(),
    hasUploadedRequirements: false, // New user hasn't uploaded requirements yet
  },
  {
    id: "2",
    name: "Snow",
    email: "snow@university.edu",
    role: "lecturer",
    department: "Computer Science",
    students: ["Rúnda"],
    createdAt: new Date("2023-08-01"),
    lastLogin: new Date(),
    hasUploadedRequirements: true, // Lecturer doesn't need requirements upload
  },
  {
    id: "3",
    name: "Admin User",
    email: "admin@university.edu",
    role: "superadmin",
    createdAt: new Date("2023-01-01"),
    lastLogin: new Date(),
    hasUploadedRequirements: true, // Admin doesn't need requirements upload
  },
];

// Mock sessions
const sessions: Map<string, Session> = new Map();

export class AuthService {
  static async login(email: string, password: string): Promise<Session | null> {
    // Mock authentication - in real app, this would validate against a database
    const user = users.find(u => u.email === email);
    
    if (user && password === "password123") {
      const token = `mock-jwt-token-${user.id}-${Date.now()}`;
      const session: Session = {
        user,
        token,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      };
      
      sessions.set(token, session);
      return session;
    }
    
    return null;
  }

  static async logout(token: string): Promise<void> {
    sessions.delete(token);
  }

  static async getSession(token: string): Promise<Session | null> {
    return sessions.get(token) || null;
  }

  static async getUser(token: string): Promise<User | null> {
    const session = await this.getSession(token);
    return session?.user || null;
  }

  static async getAllUsers(): Promise<User[]> {
    return users;
  }

  static async getUserById(id: string): Promise<User | null> {
    return users.find(u => u.id === id) || null;
  }

  static async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updates };
      return users[userIndex];
    }
    return null;
  }

  static async getStudentsByLecturer(lecturerId: string): Promise<User[]> {
    const lecturer = users.find(u => u.id === lecturerId);
    if (lecturer?.students) {
      return users.filter(u => lecturer.students!.includes(u.id));
    }
    return [];
  }

  static async getLecturerByStudent(studentId: string): Promise<User | null> {
    const student = users.find(u => u.id === studentId);
    if (student?.supervisor) {
      return users.find(u => u.name === student.supervisor) || null;
    }
    return null;
  }

  // New method to update user's requirements upload status
  static async updateUserRequirements(userId: string, requirementsData: any): Promise<User | null> {
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      users[userIndex] = {
        ...users[userIndex],
        hasUploadedRequirements: true,
        requirementsData,
      };
      return users[userIndex];
    }
    return null;
  }
}

// Client-side token management
export const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

export const setAuthToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
  }
};

export const removeAuthToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
  }
};

export const getCurrentUser = async (): Promise<User | null> => {
  const token = getAuthToken();
  if (!token) return null;
  
  return await AuthService.getUser(token);
};
