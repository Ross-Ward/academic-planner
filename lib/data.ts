export interface Project {
  id: string;
  title: string;
  description: string;
  studentId: string;
  supervisorId: string;
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold';
  progress: number;
  startDate: Date;
  endDate: Date;
  milestones: Milestone[];
  createdAt: Date;
  updatedAt: Date;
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

export interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  status: 'pending' | 'in_progress' | 'completed' | 'overdue';
  completedAt?: Date;
  type: 'literature_review' | 'methodology' | 'data_collection' | 'analysis' | 'writing' | 'submission';
}

export interface Submission {
  id: string;
  title: string;
  description: string;
  studentId: string;
  supervisorId: string;
  type: 'assignment' | 'draft' | 'final' | 'progress_report';
  status: 'submitted' | 'reviewed' | 'approved' | 'rejected' | 'needs_revision';
  fileUrl?: string;
  grade?: string;
  feedback?: string;
  submittedAt: Date;
  reviewedAt?: Date;
  dueDate: Date;
}

export interface Meeting {
  id: string;
  title: string;
  description: string;
  studentId: string;
  supervisorId: string;
  type: 'supervision' | 'progress_review' | 'feedback' | 'planning';
  status: 'scheduled' | 'completed' | 'cancelled';
  scheduledAt: Date;
  duration: number; // minutes
  location?: string;
  notes?: string;
  createdAt: Date;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  type: 'text' | 'file' | 'system';
  read: boolean;
  createdAt: Date;
}

// In-memory data storage (in real app, this would be a database)
let projects: Project[] = [];
let submissions: Submission[] = [];
let meetings: Meeting[] = [];
let messages: Message[] = [];

// Initialize with some sample data
const initializeData = () => {
  if (projects.length === 0) {
    // Add sample project for existing users
    projects.push({
      id: '1',
      title: 'Machine Learning in Healthcare',
      description: 'Developing ML algorithms for early disease detection using medical imaging data.',
      studentId: '1',
      supervisorId: '2',
      status: 'in_progress',
      progress: 68,
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-12-15'),
      milestones: [
        {
          id: '1',
          title: 'Literature Review',
          description: 'Complete comprehensive literature review',
          dueDate: new Date('2024-03-15'),
          status: 'completed',
          completedAt: new Date('2024-03-10'),
          type: 'literature_review',
        },
        {
          id: '2',
          title: 'Methodology Design',
          description: 'Design research methodology and data collection plan',
          dueDate: new Date('2024-05-15'),
          status: 'in_progress',
          type: 'methodology',
        },
        {
          id: '3',
          title: 'Data Collection',
          description: 'Collect and preprocess medical imaging data',
          dueDate: new Date('2024-07-15'),
          status: 'pending',
          type: 'data_collection',
        },
      ],
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date(),
    });
  }

  if (submissions.length === 0) {
    submissions.push(
      {
        id: '1',
        title: 'Literature Review',
        description: 'Comprehensive review of ML applications in healthcare',
        studentId: '1',
        supervisorId: '2',
        type: 'assignment',
        status: 'approved',
        grade: 'A-',
        feedback: 'Excellent analysis of current research. Consider adding more recent studies from 2024.',
        submittedAt: new Date('2024-03-10'),
        reviewedAt: new Date('2024-03-12'),
        dueDate: new Date('2024-03-15'),
      },
      {
        id: '2',
        title: 'Research Proposal',
        description: 'Initial research proposal and methodology',
        studentId: '1',
        supervisorId: '2',
        type: 'draft',
        status: 'reviewed',
        grade: 'B+',
        feedback: 'Good foundation. Methodology section needs more detail on data collection procedures.',
        submittedAt: new Date('2024-02-20'),
        reviewedAt: new Date('2024-02-25'),
        dueDate: new Date('2024-02-28'),
      }
    );
  }

  if (meetings.length === 0) {
    meetings.push({
      id: '1',
      title: 'Progress Review Meeting',
      description: 'Monthly progress review and planning session',
      studentId: '1',
      supervisorId: '2',
      type: 'progress_review',
      status: 'scheduled',
      scheduledAt: new Date('2024-04-15T14:00:00'),
      duration: 60,
      location: 'Room 301, Computer Science Building',
      createdAt: new Date('2024-04-10'),
    });
  }

  if (messages.length === 0) {
    messages.push(
      {
        id: '1',
        senderId: '2',
        receiverId: '1',
        content: 'Great work on the literature review! Let\'s discuss the methodology in our next meeting.',
        type: 'text',
        read: true,
        createdAt: new Date('2024-03-12T10:30:00'),
      },
      {
        id: '2',
        senderId: '1',
        receiverId: '2',
        content: 'Thank you! I\'ve started working on the methodology section. Should I focus on any specific aspects?',
        type: 'text',
        read: false,
        createdAt: new Date('2024-03-12T14:15:00'),
      }
    );
  }
};

// Initialize data on first import
initializeData();

export class DataService {
  // Project methods
  static async getProjectsByStudent(studentId: string): Promise<Project[]> {
    return projects.filter(p => p.studentId === studentId);
  }

  static async getProjectsBySupervisor(supervisorId: string): Promise<Project[]> {
    return projects.filter(p => p.supervisorId === supervisorId);
  }

  static async getProject(id: string): Promise<Project | null> {
    return projects.find(p => p.id === id) || null;
  }

  static async createProject(projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<Project> {
    const newProject: Project = {
      ...projectData,
      id: Math.random().toString(36).substring(2),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    projects.push(newProject);
    return newProject;
  }

  static async updateProjectProgress(id: string, progress: number): Promise<Project | null> {
    const project = projects.find(p => p.id === id);
    if (!project) return null;
    
    project.progress = progress;
    project.updatedAt = new Date();
    return project;
  }

  static async updateMilestoneStatus(projectId: string, milestoneId: string, status: Milestone['status']): Promise<Project | null> {
    const project = projects.find(p => p.id === projectId);
    if (!project) return null;
    
    const milestone = project.milestones.find(m => m.id === milestoneId);
    if (!milestone) return null;
    
    milestone.status = status;
    if (status === 'completed') {
      milestone.completedAt = new Date();
    }
    project.updatedAt = new Date();
    
    // Recalculate project progress
    const completedMilestones = project.milestones.filter(m => m.status === 'completed').length;
    project.progress = Math.round((completedMilestones / project.milestones.length) * 100);
    
    return project;
  }

  // Create project from requirements data
  static async createProjectFromRequirements(
    studentId: string, 
    supervisorId: string, 
    requirementsData: any
  ): Promise<Project> {
    // Parse timeline to get start and end dates
    const timelineMatch = requirementsData.timeline.match(/(\d+)\s*weeks?/i);
    const durationWeeks = timelineMatch ? parseInt(timelineMatch[1]) : 20;
    
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + (durationWeeks * 7));
    
    // Create milestones based on deliverables
    const milestones: Milestone[] = requirementsData.deliverables.map((deliverable: string, index: number) => {
      const weekMatch = deliverable.match(/Week\s*(\d+)/i);
      const weekNumber = weekMatch ? parseInt(weekMatch[1]) : (index + 1) * 4;
      
      const dueDate = new Date(startDate);
      dueDate.setDate(dueDate.getDate() + (weekNumber * 7));
      
      let type: Milestone['type'] = 'writing';
      if (deliverable.toLowerCase().includes('literature')) type = 'literature_review';
      else if (deliverable.toLowerCase().includes('methodology') || deliverable.toLowerCase().includes('design')) type = 'methodology';
      else if (deliverable.toLowerCase().includes('data') || deliverable.toLowerCase().includes('collection')) type = 'data_collection';
      else if (deliverable.toLowerCase().includes('analysis')) type = 'analysis';
      else if (deliverable.toLowerCase().includes('final') || deliverable.toLowerCase().includes('thesis')) type = 'submission';
      
      return {
        id: Math.random().toString(36).substring(2),
        title: deliverable.split('(')[0].trim(),
        description: deliverable,
        dueDate,
        status: 'pending',
        type,
      };
    });
    
    const project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'> = {
      title: requirementsData.title,
      description: requirementsData.abstract,
      studentId,
      supervisorId,
      status: 'planning',
      progress: 0,
      startDate,
      endDate,
      milestones,
      requirementsData,
    };
    
    return await this.createProject(project);
  }

  // Submission methods
  static async getSubmissionsByStudent(studentId: string): Promise<Submission[]> {
    return submissions.filter(s => s.studentId === studentId);
  }

  static async getSubmissionsBySupervisor(supervisorId: string): Promise<Submission[]> {
    return submissions.filter(s => s.supervisorId === supervisorId);
  }

  static async getSubmission(id: string): Promise<Submission | null> {
    return submissions.find(s => s.id === id) || null;
  }

  static async createSubmission(submission: Omit<Submission, 'id' | 'submittedAt'>): Promise<Submission> {
    const newSubmission: Submission = {
      ...submission,
      id: Math.random().toString(36).substring(2),
      submittedAt: new Date(),
    };
    submissions.push(newSubmission);
    return newSubmission;
  }

  static async updateSubmissionStatus(id: string, status: Submission['status'], feedback?: string, grade?: string): Promise<Submission | null> {
    const submission = submissions.find(s => s.id === id);
    if (!submission) return null;
    
    submission.status = status;
    submission.reviewedAt = new Date();
    if (feedback) submission.feedback = feedback;
    if (grade) submission.grade = grade;
    
    return submission;
  }

  // Meeting methods
  static async getMeetingsByStudent(studentId: string): Promise<Meeting[]> {
    return meetings.filter(m => m.studentId === studentId);
  }

  static async getMeetingsBySupervisor(supervisorId: string): Promise<Meeting[]> {
    return meetings.filter(m => m.supervisorId === supervisorId);
  }

  static async getMeeting(id: string): Promise<Meeting | null> {
    return meetings.find(m => m.id === id) || null;
  }

  static async createMeeting(meeting: Omit<Meeting, 'id' | 'createdAt'>): Promise<Meeting> {
    const newMeeting: Meeting = {
      ...meeting,
      id: Math.random().toString(36).substring(2),
      createdAt: new Date(),
    };
    meetings.push(newMeeting);
    return newMeeting;
  }

  static async updateMeetingStatus(id: string, status: Meeting['status']): Promise<Meeting | null> {
    const meeting = meetings.find(m => m.id === id);
    if (!meeting) return null;
    
    meeting.status = status;
    return meeting;
  }

  // Message methods
  static async getMessagesBetweenUsers(user1Id: string, user2Id: string): Promise<Message[]> {
    return messages.filter(m => 
      (m.senderId === user1Id && m.receiverId === user2Id) ||
      (m.senderId === user2Id && m.receiverId === user1Id)
    ).sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  static async sendMessage(message: Omit<Message, 'id' | 'createdAt'>): Promise<Message> {
    const newMessage: Message = {
      ...message,
      id: Math.random().toString(36).substring(2),
      createdAt: new Date(),
    };
    messages.push(newMessage);
    return newMessage;
  }

  static async markMessageAsRead(messageId: string): Promise<Message | null> {
    const message = messages.find(m => m.id === messageId);
    if (!message) return null;
    
    message.read = true;
    return message;
  }

  // Analytics methods
  static async getStudentProgress(studentId: string): Promise<{
    overallProgress: number;
    completedMilestones: number;
    totalMilestones: number;
    upcomingDeadlines: number;
    daysRemaining: number;
    recentSubmissions: number;
  }> {
    const studentProjects = await this.getProjectsByStudent(studentId);
    const totalMilestones = studentProjects.reduce((sum, project) => 
      sum + project.milestones.length, 0
    );
    const completedMilestones = studentProjects.reduce((sum, project) => 
      sum + project.milestones.filter(m => m.status === 'completed').length, 0
    );
    const overallProgress = studentProjects.length > 0 
      ? studentProjects.reduce((sum, project) => sum + project.progress, 0) / studentProjects.length
      : 0;
    
    const upcomingDeadlines = studentProjects.reduce((sum, project) => 
      sum + project.milestones.filter(m => 
        m.status === 'pending' && m.dueDate > new Date()
      ).length, 0
    );

    const daysRemaining = studentProjects.length > 0 
      ? Math.max(0, Math.ceil((studentProjects[0].endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)))
      : 0;

    const recentSubmissions = submissions.filter(s => 
      s.studentId === studentId && 
      s.submittedAt > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
    ).length;

    return {
      overallProgress: Math.round(overallProgress),
      completedMilestones,
      totalMilestones,
      upcomingDeadlines,
      daysRemaining,
      recentSubmissions,
    };
  }

  static async getSupervisorStats(supervisorId: string): Promise<{
    totalStudents: number;
    activeProjects: number;
    pendingSubmissions: number;
    upcomingMeetings: number;
    averageProgress: number;
    recentMessages: number;
  }> {
    const projects = await this.getProjectsBySupervisor(supervisorId);
    const submissions = await this.getSubmissionsBySupervisor(supervisorId);
    const meetings = await this.getMeetingsBySupervisor(supervisorId);
    
    const uniqueStudents = new Set(projects.map(p => p.studentId)).size;
    const activeProjects = projects.filter(p => p.status === 'in_progress').length;
    const pendingSubmissions = submissions.filter(s => s.status === 'submitted').length;
    const upcomingMeetings = meetings.filter(m => 
      m.status === 'scheduled' && m.scheduledAt > new Date()
    ).length;
    const averageProgress = projects.length > 0 
      ? projects.reduce((sum, p) => sum + p.progress, 0) / projects.length
      : 0;

    const recentMessages = messages.filter(m => 
      m.senderId === supervisorId && 
      m.createdAt > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
    ).length;

    return {
      totalStudents: uniqueStudents,
      activeProjects,
      pendingSubmissions,
      upcomingMeetings,
      averageProgress: Math.round(averageProgress),
      recentMessages,
    };
  }

  // Reset data for testing
  static async resetData(): Promise<void> {
    projects = [];
    submissions = [];
    meetings = [];
    messages = [];
    initializeData();
  }
}
