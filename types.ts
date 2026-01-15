
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface LeadInfo {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  area?: string;
  budget?: string;
}
