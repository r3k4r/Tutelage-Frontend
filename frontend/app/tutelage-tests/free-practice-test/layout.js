import { constructMetadata } from '@/common/utils/seo';

export const metadata = constructMetadata({
  title: "Free Practice Test | Tutelage Tests",
  description: "Free English proficiency practice test by Tutelage. Assess your grammar, vocabulary, and comprehension with multiple-choice questions. Get immediate results identifying your current English level from A1 to C2. No registration required, completely free, and designed for all proficiency levels. Answer honestly and receive an accurate assessment of your strengths and areas for development. Track your progress by retaking the test anytime.",
  path: '/tutelage-tests/free-practice-test',
  ogImage: '/tutelagetest/freepractice/free_1.avif',
});

export default function FreePracticeTestLayout({ children }) {
  return children;
}
