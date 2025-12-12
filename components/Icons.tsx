import React from 'react';
import { 
  Home, User, Briefcase, FileText, Layers, Mail, 
  Github, Linkedin, Twitter, LogIn, LogOut, Plus, Trash2, Edit2, 
  Save, X, Code, Palette, Server, Globe, Smartphone,
  Menu, ChevronRight, ExternalLink, Download,
  Eye, EyeOff, Lock, Settings, Key, CheckSquare,
  Award, Upload, Maximize2, FileCheck,
  Instagram, Facebook, MessageCircle,
  Crop, Move, ZoomIn, RotateCw,
  MessageSquare, Clock, CheckCircle, Inbox
} from 'lucide-react';

export const Icons: Record<string, React.ElementType> = {
  Home, User, Briefcase, FileText, Layers, Mail,
  Github, Linkedin, Twitter, LogIn, LogOut, Plus, Trash2, Edit2,
  Save, X, Code, Palette, Server, Globe, Smartphone,
  Menu, ChevronRight, ExternalLink, Download,
  Eye, EyeOff, Lock, Settings, Key, CheckSquare,
  Award, Upload, Maximize2, FileCheck,
  Instagram, Facebook, MessageCircle,
  Crop, Move, ZoomIn, RotateCw,
  MessageSquare, Clock, CheckCircle, Inbox
};

export const Icon = ({ name, size = 20, className = "" }: { name: string, size?: number, className?: string }) => {
  const LucideIcon = Icons[name] || Icons.Code;
  return <LucideIcon size={size} className={className} />;
};