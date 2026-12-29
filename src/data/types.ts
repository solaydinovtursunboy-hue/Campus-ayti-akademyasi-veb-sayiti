export type Language = 'uz' | 'ru' | 'en';
export type Gender = 'male' | 'female';
export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';
export type CourseId = 'robotics' | 'programming';
export type ScheduleId = 'odd' | 'even';

export interface UserProfile {
  firstName: string;
  lastName: string;
  gender: Gender;
}
