
import React, { useState, useEffect } from 'react';
import { GamePhase, GameState, Scenario, Threat, GameMode, Difficulty, SWOTItem } from './types';
import { generateScenario, generateThreat } from './services/geminiService';
import { 
  Users, 
  User,
  Play, 
  Trophy, 
  Target, 
  Flame, 
  AlertTriangle, 
  Lightbulb, 
  Zap, 
  Clock, 
  RefreshCw,
  Cpu,
  BrainCircuit,
  Settings,
  ShieldCheck,
  TrendingUp,
  Layers,
  Skull,
  Dices,
  BookOpen,
  HelpCircle,
  X,
  ChevronRight,
  Info,
  Bomb,
  Award,
  ChevronDown,
  Terminal,
  Quote
} from 'lucide-react';

const INITIAL_TIME = 600; // 10 minutes

const STRENGTHS: SWOTItem[] = [
  { title: "Senior Engineers", description: "ทีมมีบุคลากรระดับพระกาฬที่เชี่ยวชาญสถาปัตยกรรมระดับลึก สามารถตรวจสอบ Code และวางโครงสร้างที่รองรับการขยายตัวได้ทันทีโดยไม่ต้องลองผิดลองถูก" },
  { title: "High Test Coverage", description: "Codebase มี Unit Test ที่แข็งแกร่งครอบคลุมเกิน 70% ทำให้ทีมกล้าที่จะ Refactor หรือเพิ่มฟีเจอร์ใหม่โดยไม่ต้องกังวลว่าจะเกิด Regression หรือบั๊กในส่วนที่ไม่ได้แตะ" },
  { title: "Auto DevOps Pipeline", description: "ระบบ CI/CD ทำงานแบบอัตโนมัติเต็มรูปแบบ ตั้งแต่การรัน Test, Security Scan ไปจนถึงการ Deploy ลง Staging ทำให้วงจรการพัฒนาไหลลื่นและลดความผิดพลาดจากมนุษย์" },
  { title: "Full Documentation", description: "ระบบมีเอกสารอธิบายการทำงาน (README, API Spec, Architecture Diagram) ที่ครบถ้วนและทันสมัย ช่วยลดระยะเวลาในการ Onboard คนใหม่และการสื่อสารระหว่าง Squad" },
  { title: "Incident Experience", description: "ทีมเคยเผชิญกับเหตุการณ์ระบบล่มครั้งใหญ่มาแล้ว ทำให้มีกระบวนการ War room และ Incident Management ที่เป็นระบบ สามารถกู้คืนระบบให้กลับมาทำงานปกติได้ในเวลาอันสั้น" },
  { title: "Strong Tech Lead", description: "มีผู้นำทางเทคนิคที่เด็ดขาดและมองการณ์ไกล สามารถตัดสินใจเลือก Technology Stack ที่เหมาะสมกับ Business Requirement ในระยะยาวได้อย่างแม่นยำ" },
  { title: "Observability Suite", description: "ระบบ Monitor และ Alert ถูกตั้งค่าไว้ครบถ้วน (Grafana, Loki, Tempo) ช่วยให้ทีมเห็นความผิดปกติก่อนที่ผู้ใช้งานจะแจ้งเข้ามา และวิเคราะห์ต้นตอของปัญหาได้จากร่องรอยใน Log" },
  { title: "Collaboration Culture", description: "วัฒนธรรมการช่วยเหลือกัน (Pair Programming) และการทำ Code Review ที่เน้นคุณภาพมากกว่าการจับผิด ทำให้ความรู้ทางเทคนิคกระจายตัวอยู่ทั่วทั้งทีม" },
  { title: "UI Component Library", description: "ทีมมี Design System และ Reusable Component ที่เสถียรแล้ว ช่วยให้การพัฒนา Frontend หน้าใหม่ๆ ทำได้รวดเร็วเหมือนการต่อจิ๊กซอว์ และมีความสวยงามสม่ำเสมอ" },
  { title: "Domain Business Expert", description: "นักพัฒนาเข้าใจหัวใจของธุรกิจและพฤติกรรมลูกค้าเป็นอย่างดี ทำให้สามารถเสนอทางเลือกทางเทคนิคที่ช่วยสร้างมูลค่าเพิ่มให้กับธุรกิจได้อย่างสูงสุด" },
  { title: "Ultra Fast CI/CD", description: "ระยะเวลาตั้งแต่เริ่ม Commit ไปจนถึง Production ใช้เวลาน้อยกว่า 10 นาที ทำให้ทีมสามารถทำ Rapid Experimentation และแก้บั๊กเฉพาะหน้าได้ทันที" },
  { title: "Automated Regression", description: "มีการรัน End-to-End Test ครอบคลุมฟีเจอร์หลักทุกส่วนก่อนปล่อยของ ทำให้มั่นใจได้ว่าประสบการณ์ของผู้ใช้งานจะไม่สะดุดหลังจากที่มีการอัปเดต" },
  { title: "Auto-scaling Infra", description: "Infrastructure ถูกวางไว้บนระบบที่รองรับการขยายตัวอัตโนมัติ (K8s HPA) ทำให้ไม่ต้องกังวลเรื่องระบบล่มเมื่อมีการยิงแคมเปญการตลาดที่มีคนเข้าใช้จำนวนมาก" },
  { title: "Unified Design System", description: "ภาษาทางการออกแบบ (Design Language) ที่ตรงกันระหว่าง Designer และ Developer ช่วยลดความขัดแย้งและเวลาในการแก้ CSS หรือ UI ที่ไม่ตรงตาม Mockup" },
  { title: "Security Guideline", description: "มีมาตรฐานความปลอดภัยที่เข้มงวดและมีการใช้ SAST/DAST Tools ตรวจสอบโค้ดสม่ำเสมอ ช่วยปิดโอกาสการเกิดช่องโหว่ร้ายแรงตั้งแต่อยู่ในขั้นตอนการพัฒนา" }
];

const WEAKNESSES: SWOTItem[] = [
  { title: "Heavy Legacy Code", description: "ระบบหลักบางส่วนยังทำงานอยู่บนเทคโนโลยีที่ล้าสมัยและไม่มีคนกล้าแตะ การแก้ไขเพียงเล็กน้อยอาจส่งผลกระทบต่อเนื่องเป็นทอดๆ (Ripple Effect) ที่คาดไม่ถึง" },
  { title: "Outdated Documentation", description: "เอกสารทางเทคนิคไม่ได้ถูกอัปเดตมานานกว่า 1 ปี ข้อมูลบางส่วนขัดแย้งกับโค้ดปัจจุบัน ทำให้ Developer ต้องเสียเวลาไล่โค้ด (Reverse Engineering) เพื่อหาความจริง" },
  { title: "No Dedicated QA", description: "ทีมขาด QA หรือ Tester มืออาชีพ ทำให้นักพัฒนาต้องทำ Manual Test เองทั้งหมด ซึ่งมักจะมองข้าม Edge Cases หรือพฤติกรรมที่ผิดปกติของผู้ใช้งานบางกลุ่ม" },
  { title: "Huge Technical Debt", description: "หนี้ทางเทคนิคสะสมมานานจากการทำฟีเจอร์แบบเร่งด่วน (Quick Wins) ทำให้ระบบซับซ้อนเกินความจำเป็น (Spaghetti Code) และยากต่อการเพิ่มฟีเจอร์ใหม่ในอนาคต" },
  { title: "Painfully Slow Builds", description: "การรัน Pipeline แต่ละครั้งใช้เวลานานเกิน 20-30 นาที ทำให้วงจรการ Feedback (Feedback Loop) ล่าช้า นักพัฒนาต้องรอคอยนานเกินไปและเสียสมาธิในการทำงาน" },
  { title: "Manual Approval Gates", description: "การจะปล่อยของแต่ละครั้งต้องรอการอนุมัติผ่าน Email หรือ Ticket จากหลายแผนก ทำให้เกิดคอขวด (Bottleneck) และไม่สามารถทำ Continuous Delivery ได้จริง" },
  { title: "Unclear Code Ownership", description: "ไม่มีการระบุชัดเจนว่าส่วนไหนเป็นความรับผิดชอบของทีมใด เมื่อเกิดปัญหาหรือต้องปรับปรุงสถาปัตยกรรมจะเกิดการโยนงานกันไปมาและไม่มีใครกล้าตัดสินใจ" },
  { title: "Cloud Infra Knowledge Gap", description: "ทีมเก่งด้าน Application Logic แต่ขาดความรู้เชิงลึกด้าน Infrastructure และ Cloud Services ทำให้การตั้งค่า Resource ไม่เหมาะสมและสิ้นเปลืองงบประมาณ" },
  { title: "Zero Performance Testing", description: "ไม่เคยมีการรัน Load Test หรือ Stress Test มาก่อน ทำให้ไม่รู้ขีดจำกัดสูงสุดของระบบ และมีความเสี่ยงสูงที่จะล่มเมื่อมีผู้ใช้งานพร้อมกันจำนวนมาก" },
  { title: "Extreme Requirement Shifts", description: "ขอบเขตของงาน (Scope) เปลี่ยนแปลงตลอดเวลาตามใจผู้บริหาร ทำให้ทีมต้องรื้อโค้ดบ่อยครั้งจนสูญเสียความกระหายในการพัฒนาและงานล่าช้า" },
  { title: "Overwhelming Backlog", description: "ปริมาณงานที่ค้างอยู่มีมหาศาลเมื่อเทียบกับจำนวนคน ทำให้ทีมต้องทำงานภายใต้ความกดดันสูงตลอดเวลา และไม่มีเวลาสำหรับการศึกษาเทคโนโลยีใหม่ๆ" },
  { title: "High On-call Burnout", description: "ปัญหา Production Incident เกิดขึ้นบ่อยจนสมาชิกทีมต้องสลับกัน On-call แทบทุกสัปดาห์ ส่งผลต่อสภาพจิตใจและความคิดสร้างสรรค์ของทีมในระยะยาว" },
  { title: "Paralyzing Refactor Fear", description: "ความกลัวที่จะทำระบบล่มทำให้ทีมเลือกที่จะไม่แตะต้องโค้ดที่แย่ และใช้วิธีเขียนโค้ดทับซ้อนเข้าไปเรื่อยๆ จนระบบพังทลายลงในที่สุด (Software Rot)" },
  { title: "Inter-team Dependency", description: "ฟีเจอร์ส่วนใหญ่ต้องรอ API จากทีมอื่นที่ทำงานช้ากว่า ทำให้ทีมต้องค้างงานไว้กลางทางบ่อยครั้ง (Blocked) และไม่สามารถควบคุมกำหนดการปล่อยของได้เอง" },
  { title: "Fragile Test Environments", description: "ระบบสำหรับทดสอบมักจะพัง ข้อมูลไม่อัปเดต หรือไม่เหมือนกับ Production จริงๆ ทำให้การทดสอบบน Test Environment ไม่สามารถการันตีผลลัพธ์บน Production ได้" }
];

const OPPORTUNITIES: SWOTItem[] = [
  { title: "Modernization Budget", description: "บริษัทอนุมัติงบประมาณก้อนใหญ่สำหรับการทำ Digital Transformation และอัปเกรด Infrastructure ทำให้เราสามารถเลือกซื้อ Tool หรือเช่า Service แพงๆ มาใช้ได้" },
  { title: "AI-Powered Coding", description: "การอนุญาตให้ใช้เครื่องมือ AI เช่น GitHub Copilot หรือ Cursor ช่วยเพิ่มความเร็วในการเขียนโค้ดซ้ำซาก และช่วยในการค้นหาทางเลือกในการ Refactor โค้ดเก่าได้ดีขึ้น" },
  { title: "Strong Customer Growth", description: "ฐานลูกค้าเติบต่ออย่างต่อเนื่อง ทำให้มีข้อมูลพฤติกรรมจริงจำนวนมากสำหรับการวิเคราะห์และออกแบบฟีเจอร์ที่ตรงใจผู้ใช้งานมากขึ้น" },
  { title: "Cloud Native Adoption", description: "โอกาสในการเปลี่ยนจาก VM แบบเดิมมาเป็น Serverless หรือ Managed Services เพื่อลดภาระการดูแลระบบและเพิ่มความสามารถในการสเกลแบบไร้ขีดจำกัด" },
  { title: "Dedicated Perf Budget", description: "มีงบประมาณพิเศษเพื่อใช้ในการปรับปรุงประสิทธิภาพของระบบโดยเฉพาะ เหมาะสำหรับทีมที่ต้องการแก้เรื่องความช้าหรือระบบค้าง" },
  { title: "DevEx Focus", description: "บริษัทริเริ่มโปรเจกต์ Developer Experience เพื่อปรับปรุงเครื่องมือและกระบวนการทำงานให้เป็นมิตรกับนักพัฒนามากขึ้น ช่วยให้ทำงานได้สนุกและเร็วขึ้น" },
  { title: "Platform Team Support", description: "การจัดตั้งทีม Platform กลางที่จะเข้ามาช่วยดูแลมาตรฐานและระบบหลังบ้านให้ ทำให้ทีม Feature สามารถโฟกัสกับ Business Value ได้เต็มที่" },
  { title: "Strategic Refactor Sprint", description: "ผู้บริหารยอมรับความจริงเรื่อง Technical Debt และอนุญาตให้มี Sprint พิเศษสำหรับการล้างหนี้ทางเทคนิคโดยไม่ต้องทำฟีเจอร์ใหม่" },
  { title: "Microservices Architecture", description: "โอกาสในการแยกโปรเจกต์ยักษ์ใหญ่ (Monolith) ออกเป็นบริการย่อยๆ เพื่อให้แต่ละทีมสามารถ Deploy งานได้อย่างอิสระและใช้เทคโนโลยีที่ต่างกันได้" },
  { title: "Total UX Redesign", description: "โปรเจกต์ Re-brand และ Re-design ครั้งใหญ่ที่จะช่วยลบภาพจำเดิมๆ ที่ใช้งานยาก และสร้างมาตรฐานการใช้งานใหม่ที่ทันสมัยและเป็นมิตร" },
  { title: "Next-gen Observability", description: "การเปิดให้ใช้เครื่องมือติดตามระบบตัวใหม่ที่สามารถเจาะลึกไปถึงระดับ Function Call ทำให้การแก้บั๊กยากๆ บน Production กลายเป็นเรื่องง่าย" },
  { title: "Vendor Migration Support", description: "พาร์ทเนอร์ด้านคลาวด์ยินดีส่งผู้เชี่ยวชาญเข้ามาช่วยวางแผนและลงมือทำ Migration ร่วมกับทีมเราโดยไม่คิดค่าใช้จ่ายเพิ่มเติม" },
  { title: "Talent Acquisition Drive", description: "แผนการจ้างงานใหม่ที่เน้นดึงตัวผู้เชี่ยวชาญเฉพาะทาง (เช่น Security Engineer, SRE) เข้ามาเสริมทีมเพื่อแก้ปัญหาที่คั่งค้างมานาน" },
  { title: "Internal Innovation Lab", description: "พื้นที่สำหรับทดลองไอเดียใหม่ๆ ที่อาจจะไม่เกี่ยวกับงานหลัก เพื่อค้นหานวัตกรรมที่จะช่วยให้บริษัทก้าวนำคู่แข่งในตลาดได้" },
  { title: "Data Analytics Insights", description: "การเข้าถึงเครื่องมือวิเคราะห์ข้อมูลขนาดใหญ่ที่จะบอกได้ว่าผู้ใช้งานติดขัดตรงไหน ทำให้เราแก้ปัญหาได้ถูกจุดและไม่เสียเวลากับฟีเจอร์ที่ไม่มีคนใช้" }
];

const TARGETS: SWOTItem[] = [
  { title: "Halve Production Incidents", description: "เป้าหมายหลักคือการลดจำนวนเหตุการณ์ระบบล่มหรือบั๊กร้ายแรงลง 50% ภายใน 6 เดือน เพื่อกู้คืนความเชื่อมั่นของลูกค้าและทีมบริหาร" },
  { title: "Under 5 Min Deploys", description: "ลดเวลาการ Deploy ตั้งแต่ Merge ไปจนถึง Production ให้เหลือไม่เกิน 5 นาที เพื่อให้ทีมสามารถส่งมอบคุณค่าและแก้ปัญหาได้รวดเร็วที่สุด" },
  { title: "Achieve 85% Coverage", description: "เพิ่มความครอบคลุมของการทดสอบอัตโนมัติในส่วนธุรกิจที่สำคัญ (Core Business Logic) ให้ถึง 85% เพื่อลดความเสี่ยงในการแก้ไขระบบในอนาคต" },
  { title: "Support 10x Load", description: "ปรับปรุงสถาปัตยกรรมและคอขวดต่างๆ เพื่อให้ระบบสามารถรองรับจำนวนผู้ใช้งานพร้อมกันได้มากขึ้น 10 เท่าจากปัจจุบัน โดยไม่มีอาการหน่วง" },
  { title: "Sub-2s Page Loads", description: "ทำให้หน้าเว็บไซต์หรือแอปพลิเคชันหลักโหลดเสร็จสมบูรณ์พร้อมใช้งานภายในเวลาไม่เกิน 2 วินาที แม้อยู่ในเครือข่ายที่มีความเร็วต่ำ" },
  { title: "Full Cloud Migration", description: "เป้าหมายในการย้ายระบบทั้งหมดออกจาก Data Center แบบเดิมมาอยู่บน Public Cloud ให้เสร็จสิ้นภายใน 1 ปีเพื่อความยืดหยุ่นและทันสมัย" },
  { title: "Reduce MTTR to 30m", description: "ลดเวลาเฉลี่ยในการตรวจพบปัญหาและแก้ไขให้ระบบกลับมาใช้งานปกติ (Mean Time To Recovery) ให้เหลือไม่เกิน 30 นาทีในทุกระดับความรุนแรง" },
  { title: "Gold Security Rating", description: "ปรับปรุงระบบให้ผ่านการประเมินมาตรฐานความปลอดภัยระดับสูงสุดของอุตสาหกรรม และไม่พบช่องโหว่ระดับ Critical แม้แต่จุดเดียว" },
  { title: "Major Launch 90 Days", description: "พัฒนาและส่งมอบผลิตภัณฑ์ตัวใหม่ที่ซับซ้อนให้สำเร็จและใช้งานได้จริงภายในเวลา 90 วัน โดยเน้นคุณภาพและความเสถียรเป็นหลัก" },
  { title: "30% Cloud Cost Savings", description: "บริหารจัดการทรัพยากรบนคลาวด์ให้มีประสิทธิภาพสูงสุด เพื่อลดค่าใช้จ่ายลง 30% โดยที่ประสิทธิภาพของระบบต้องไม่ลดลง" },
  { title: "Automate All the Things", description: "กำจัดงาน Manual ในกระบวนการพัฒนาทั้งหมดให้เป็นศูนย์ เพื่อให้การทำงานมีความแม่นยำ รวดเร็ว และนักพัฒนาสามารถโฟกัสแต่งานสร้างสรรค์" },
  { title: "Global Multi-region HA", description: "วางระบบให้ทำงานได้พร้อมกันหลายภูมิภาคทั่วโลก (Active-Active) เพื่อให้มั่นใจว่าหากภูมิภาคหนึ่งล่ม ระบบยังทำงานต่อได้ไร้รอยต่อ" },
  { title: "Zero Downtime Guarantee", description: "อัปเกรดระบบให้สามารถทำการบำรุงรักษาหรืออัปเดตฟีเจอร์ใหม่ได้ตลอด 24 ชั่วโมง โดยที่ผู้ใช้งานไม่รู้สึกถึงการหยุดชะงักแม้แต่วินาทีเดียว" },
  { title: "Self-service Infrastructure", description: "สร้างระบบที่ให้นักพัฒนาสามารถขอ Resource ทางเทคนิคได้เองทันทีผ่านระบบอัตโนมัติ ช่วยลดเวลารอคอยจากทีม Infra ได้มหาศาล" },
  { title: "Zero Bug Leakage", description: "พัฒนากระบวนการตรวจสอบคุณภาพที่เข้มข้นจนไม่มีบั๊กหลุดรอดจากเครื่องนักพัฒนาไปถึงมือลูกค้าในฟีเจอร์หลัก (Critical Path) 100%" }
];

const SCENARIO_TEMPLATES = [
  {
    title: "Legacy System Overhaul",
    category: "Infrastructure",
    description: "The core banking system is 15 years old and running on monolithic architecture. Business wants to move to Microservices to enable rapid feature deployment."
  },
  {
    title: "Global E-commerce Expansion",
    category: "Scalability",
    description: "Our local success has led to a push for global presence. We need to handle 100x traffic and multi-region data consistency."
  },
  {
    title: "Security Hardening Initiative",
    category: "Security",
    description: "After a series of minor leaks, the board has demanded a 'zero-trust' architecture implementation across all internal services."
  }
];

const THREAT_LIST: Threat[] = [
  {
    title: "Major Data Breach",
    description: "An unpatched zero-day vulnerability in a third-party library has been exploited. Customer PII might be exposed.",
    impact: "Legal teams are involved, all deployment must stop for a security audit, and trust is at an all-time low."
  },
  {
    title: "Sudden Traffic Spike",
    description: "A viral marketing campaign has caused a 500% surge in traffic unexpectedly.",
    impact: "Database connections are saturated, and the payment gateway is intermittently failing. UX is degrading rapidly."
  },
  {
    title: "Key Personnel Resignation",
    description: "The Lead DevOps engineer and two Senior Backend devs have resigned simultaneously to join a competitor.",
    impact: "Deployment knowledge is lost, and the roadmap is severely compromised. Documentation is missing for critical parts."
  },
  {
    title: "Cloud Provider Outage",
    description: "Our primary cloud region is experiencing a global DNS outage. All services are unreachable.",
    impact: "Zero revenue during downtime, brand damage, and we realize our multi-region failover wasn't fully tested."
  }
];

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    teamA: 'Team Alpha',
    teamB: 'Team Bravo',
    gameMode: GameMode.TWO_TEAMS,
    difficulty: Difficulty.NORMAL,
    currentPhase: GamePhase.LOBBY,
    scenario: null,
    threats: [],
    timerSeconds: INITIAL_TIME,
    aiEnabled: true
  });

  const [timerActive, setTimerActive] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  useEffect(() => {
    let interval: any;
    if (timerActive && state.timerSeconds > 0) {
      interval = setInterval(() => {
        setState(prev => ({ ...prev, timerSeconds: prev.timerSeconds - 1 }));
      }, 1000);
    } else if (state.timerSeconds === 0) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, state.timerSeconds]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const getShuffledItems = (arr: any[], count: number) => {
    return [...arr].sort(() => 0.5 - Math.random()).slice(0, count);
  };

  const generateManualScenario = (): Scenario => {
    const template = SCENARIO_TEMPLATES[Math.floor(Math.random() * SCENARIO_TEMPLATES.length)];
    return {
      ...template,
      difficulty: state.difficulty,
      strengths: getShuffledItems(STRENGTHS, 1),
      weaknesses: getShuffledItems(WEAKNESSES, 1),
      opportunities: getShuffledItems(OPPORTUNITIES, 1),
      targets: getShuffledItems(TARGETS, 1),
      isAiGenerated: false
    } as Scenario;
  };

  const startPhase1 = async () => {
    if (state.aiEnabled) {
      setState(prev => ({ ...prev, currentPhase: GamePhase.GENERATING_PHASE_1 }));
      try {
        const aiScenario = await generateScenario();
        const scenario: Scenario = {
          title: aiScenario.title,
          category: aiScenario.category,
          difficulty: state.difficulty,
          description: aiScenario.description,
          strengths: [aiScenario.strength],
          weaknesses: [aiScenario.weakness],
          opportunities: [aiScenario.opportunity],
          targets: [aiScenario.target],
          isAiGenerated: true
        };
        setState(prev => ({ ...prev, scenario, currentPhase: GamePhase.PHASE_1, timerSeconds: INITIAL_TIME }));
        setTimerActive(true);
      } catch (error) {
        console.error("AI Generation failed:", error);
        const scenario = generateManualScenario();
        setState(prev => ({ ...prev, scenario, currentPhase: GamePhase.PHASE_1, timerSeconds: INITIAL_TIME }));
        setTimerActive(true);
      }
    } else {
      const scenario = generateManualScenario();
      setState(prev => ({ ...prev, scenario, currentPhase: GamePhase.PHASE_1, timerSeconds: INITIAL_TIME }));
      setTimerActive(true);
    }
  };

  const startPhase2 = async () => {
    const numThreats = Math.floor(Math.random() * 2) + 1; 
    if (state.aiEnabled && state.scenario) {
      setState(prev => ({ ...prev, currentPhase: GamePhase.GENERATING_PHASE_2 }));
      try {
        const aiThreat = await generateThreat(state.scenario);
        const threats: Threat[] = [{ ...aiThreat, isAiGenerated: true }];
        if (numThreats > 1) {
          const extraManualThreat = getShuffledItems(THREAT_LIST, 1)[0];
          threats.push(extraManualThreat);
        }
        setState(prev => ({ ...prev, threats, currentPhase: GamePhase.PHASE_2, timerSeconds: 300 }));
        setTimerActive(true);
      } catch (error) {
        console.error("AI Threat generation failed:", error);
        const threats = getShuffledItems(THREAT_LIST, numThreats);
        setState(prev => ({ ...prev, threats, currentPhase: GamePhase.PHASE_2, timerSeconds: 300 }));
        setTimerActive(true);
      }
    } else {
      const threats = getShuffledItems(THREAT_LIST, numThreats);
      setState(prev => ({ ...prev, threats, currentPhase: GamePhase.PHASE_2, timerSeconds: 300 }));
      setTimerActive(true);
    }
  };

  const renderLobby = () => (
    <div className="max-w-4xl mx-auto mt-12 p-8 bg-slate-800/80 backdrop-blur-xl rounded-[2.5rem] border border-slate-700/50 shadow-2xl animate-in fade-in duration-700 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-emerald-600/10 rounded-full blur-[100px]" />
      
      <div className="text-center mb-12 relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/50 border border-slate-700/50 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
          <Terminal size={14} /> System v2.0
        </div>
        <h1 className="text-6xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent mb-4 italic tracking-tighter">
          DEVSTORM <span className="text-slate-500 not-italic tracking-normal">SWOT</span>
        </h1>
        <p className="text-slate-400 text-lg font-medium opacity-80">Moderator-Led Strategic Brainstorming Engine</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 relative">
        <div className="space-y-6">
          <div className="p-1 bg-slate-900/50 rounded-2xl flex gap-1 border border-slate-700/30">
            <button 
              onClick={() => setState(prev => ({ ...prev, gameMode: GameMode.SINGLE }))}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-300 ${state.gameMode === GameMode.SINGLE ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <User size={18} /> <span className="font-bold text-sm">Single Team</span>
            </button>
            <button 
              onClick={() => setState(prev => ({ ...prev, gameMode: GameMode.TWO_TEAMS }))}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-300 ${state.gameMode === GameMode.TWO_TEAMS ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <Users size={18} /> <span className="font-bold text-sm">Two Teams</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className={`p-6 rounded-2xl border transition-all duration-500 ${state.gameMode === GameMode.SINGLE ? 'bg-slate-900/80 border-blue-500/30' : 'bg-slate-900/50 border-slate-700/50 opacity-100'}`}>
              <label className="block text-blue-400 font-bold mb-2 flex items-center gap-2 text-xs uppercase tracking-widest">
                <User size={14} /> {state.gameMode === GameMode.SINGLE ? 'Team' : 'Team Alpha'}
              </label>
              <input 
                className="w-full bg-transparent border-none p-0 text-white focus:ring-0 outline-none font-black text-xl placeholder:text-slate-700"
                value={state.teamA}
                onChange={e => setState(prev => ({ ...prev, teamA: e.target.value }))}
              />
            </div>
            
            {state.gameMode === GameMode.TWO_TEAMS && (
              <div className="p-6 bg-slate-900/80 rounded-2xl border border-emerald-500/30 animate-in slide-in-from-top-4 duration-500">
                <label className="block text-emerald-400 font-bold mb-2 flex items-center gap-2 text-xs uppercase tracking-widest">
                  <Users size={14} /> Team Bravo
                </label>
                <input 
                  className="w-full bg-transparent border-none p-0 text-white focus:ring-0 outline-none font-black text-xl placeholder:text-slate-700"
                  value={state.teamB}
                  onChange={e => setState(prev => ({ ...prev, teamB: e.target.value }))}
                />
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-1 bg-slate-900/50 rounded-2xl flex gap-1 border border-slate-700/30">
            {Object.values(Difficulty).map(d => (
              <button 
                key={d}
                onClick={() => setState(prev => ({ ...prev, difficulty: d }))}
                className={`flex-1 py-3 rounded-xl transition-all duration-300 text-[10px] font-black uppercase tracking-widest ${state.difficulty === d ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50 flex items-center justify-between group hover:border-blue-500/30 transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-2xl transition-all duration-500 ${state.aiEnabled ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-800 text-slate-600'}`}>
                {state.aiEnabled ? <BrainCircuit size={24} /> : <Cpu size={24} />}
              </div>
              <div>
                <h3 className="font-black text-white text-sm uppercase tracking-wide">AI Engine</h3>
                <p className="text-[10px] text-slate-500">Gemini 3 Flash Powered</p>
              </div>
            </div>
            <button 
              onClick={() => setState(prev => ({ ...prev, aiEnabled: !prev.aiEnabled }))}
              className={`w-14 h-8 rounded-full p-1 transition-all duration-300 shadow-inner ${state.aiEnabled ? 'bg-blue-600' : 'bg-slate-700'}`}
            >
              <div className={`w-6 h-6 bg-white rounded-full transition-all duration-500 ${state.aiEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>

          <button 
            onClick={() => setShowHowToPlay(true)}
            className="w-full bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50 flex items-center gap-4 hover:bg-slate-800/80 transition-all duration-300 group"
          >
            <div className="p-4 rounded-2xl bg-amber-500/10 text-amber-500 group-hover:bg-amber-500/20 transition-all duration-300">
              <BookOpen size={24} />
            </div>
            <div className="text-left">
              <h3 className="font-black text-white text-sm uppercase tracking-wide">How to play</h3>
              <p className="text-[10px] text-slate-500">Guide & Strategy Examples</p>
            </div>
          </button>
        </div>
      </div>

      <button 
        onClick={startPhase1}
        className="w-full py-6 bg-gradient-to-br from-blue-600 via-indigo-600 to-emerald-600 hover:brightness-110 text-white rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-2xl shadow-blue-500/20 uppercase tracking-widest relative z-10"
      >
        <Play fill="currentColor" size={24} className="animate-pulse" /> Launch Simulation
      </button>

      {showHowToPlay && renderHowToPlay()}
    </div>
  );

  const renderHowToPlay = () => (
    <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[60] p-4 md:p-10 flex items-center justify-center animate-in fade-in zoom-in duration-300">
      <div className="max-w-4xl w-full bg-slate-900 rounded-[2.5rem] border border-slate-800 shadow-2xl h-full max-h-[85vh] flex flex-col relative overflow-hidden">
        <button 
          onClick={() => setShowHowToPlay(false)}
          className="absolute top-6 right-6 p-2 bg-slate-800 text-slate-400 hover:text-white rounded-full z-10 transition-colors"
        >
          <X size={20} />
        </button>
        
        <div className="p-8 border-b border-slate-800 bg-slate-900/80 sticky top-0 flex items-center gap-4 shrink-0">
          <div className="p-3 bg-amber-500/10 rounded-2xl">
            <HelpCircle size={32} className="text-amber-500" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white italic tracking-tight uppercase">Strategic Guide</h2>
            <p className="text-slate-500 uppercase tracking-widest text-[10px] font-black">Learn the rules of engagement</p>
          </div>
        </div>

        <div className="overflow-y-auto p-8 space-y-10 custom-scrollbar">
          <section>
            <h3 className="text-lg font-black text-white mb-6 flex items-center gap-3 uppercase tracking-tighter">
              <Layers size={18} className="text-blue-500" /> The Loop
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { phase: "SWOT Analysis", desc: "ทีมวิเคราะห์และวางแผนกลยุทธ์", color: "blue" },
                { phase: "Chaos Trigger", desc: "อุปสรรคไม่คาดคิดจะถูกสุ่มขึ้นมา", color: "red" },
                { phase: "Execution Pitch", desc: "นำเสนอแนวทางการแก้ปัญหา", color: "emerald" }
              ].map((step, i) => (
                <div key={i} className="bg-slate-800/50 p-5 rounded-2xl border border-slate-700/50">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 font-black text-xs bg-${step.color}-500/10 text-${step.color}-500`}>0{i+1}</div>
                  <h4 className="text-white font-bold text-sm mb-1">{step.phase}</h4>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-slate-800/30 p-8 rounded-3xl border border-slate-700/50">
            <h3 className="text-lg font-black text-white mb-6 flex items-center gap-3 uppercase tracking-tighter">
              <Zap size={18} className="text-amber-500" /> Strategy Example
            </h3>
            <div className="space-y-6 text-xs">
              <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-blue-400 font-black uppercase tracking-widest text-[9px]">Case Study</span>
                  <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-500 text-[8px] font-black">INFRASTRUCTURE</span>
                </div>
                <h5 className="font-bold text-white text-sm mb-2">Cloud Migration Battle</h5>
                <p className="text-slate-400 leading-relaxed mb-4 italic">"บริษัทต้องย้ายระบบเดิมขึ้น Cloud เพื่อรองรับการขยายตัว 10 เท่า แต่เดิมไม่มีระบบออโต้สเกลและใช้เทคโนโลยีเก่า"</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex gap-2 items-center text-emerald-400 font-bold"><ShieldCheck size={12}/> Strength</div>
                    <p className="text-slate-300 text-[10px]">ใช้นักพัฒนาระดับ Senior ออกแบบ Architecture ใหม่ที่เป็น Cloud-Native ตั้งแต่ต้น</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex gap-2 items-center text-red-400 font-bold"><Flame size={12}/> Threat</div>
                    <p className="text-slate-300 text-[10px]">พบ Security Breach ระหว่างย้าย ต้องหยุดทุกอย่างเพื่อ Audit เร่งด่วน</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="p-8 border-t border-slate-800 bg-slate-900/80 flex justify-end shrink-0">
          <button 
            onClick={() => setShowHowToPlay(false)}
            className="px-12 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-blue-500/20"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );

  const renderLoading = (text: string) => (
    <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-50">
      <div className="relative mb-10">
        <div className="w-32 h-32 border-4 border-blue-500/5 border-t-blue-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center animate-pulse">
            <Layers className="text-blue-500" size={32} />
          </div>
        </div>
      </div>
      <h2 className="text-3xl font-black text-white animate-pulse uppercase tracking-[0.3em] italic">{text}</h2>
      <div className="mt-6 flex gap-2">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
      </div>
    </div>
  );

  const renderHeader = () => (
    <div className="flex flex-col md:flex-row items-center justify-between p-4 bg-slate-900/80 border-b border-slate-800/50 sticky top-0 backdrop-blur-2xl z-40 px-8 shadow-xl">
      <div className="flex items-center gap-6">
        <div className="font-black text-2xl tracking-tighter italic select-none">
          DEV<span className="text-blue-500">STORM</span>
        </div>
        <div className="h-6 w-px bg-slate-800" />
        <div className="flex gap-2">
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/5 text-blue-400 border border-blue-500/20 rounded-lg text-[9px] font-black uppercase tracking-widest">
            <User size={12} /> {state.teamA}
          </div>
          {state.gameMode === GameMode.TWO_TEAMS && (
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/5 text-emerald-400 border border-emerald-500/20 rounded-lg text-[9px] font-black uppercase tracking-widest">
              <Users size={12} /> {state.teamB}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-6 mt-4 md:mt-0">
        <div className="flex items-center gap-5 bg-black/40 px-6 py-2.5 rounded-2xl border border-slate-800/50 shadow-inner group">
          <div className="flex items-center gap-2">
            <Clock className={state.timerSeconds < 60 ? 'text-red-500 animate-pulse' : 'text-slate-500'} size={18} />
            <span className={`text-3xl font-mono font-black tabular-nums transition-colors duration-300 ${state.timerSeconds < 60 ? 'text-red-500' : 'text-white'}`}>
              {formatTime(state.timerSeconds)}
            </span>
          </div>
          <button 
            onClick={() => setTimerActive(!timerActive)} 
            className="w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-slate-700 rounded-xl transition-all duration-300 active:scale-90"
          >
            {timerActive ? <Settings size={18} className="animate-spin-slow text-slate-400" /> : <Play size={18} fill="currentColor" className="text-blue-500" />}
          </button>
        </div>
        
        <div className="flex gap-2">
          {state.currentPhase === GamePhase.PHASE_1 && (
            <button onClick={() => setState(prev => ({ ...prev, currentPhase: GamePhase.PRESENTING_1 }))} className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all active:scale-95">Pitch Phase 1</button>
          )}
          {state.currentPhase === GamePhase.PRESENTING_1 && (
            <button onClick={startPhase2} className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-red-500/20 flex items-center gap-2 transition-all active:scale-95 group">
              <Zap size={14} className="group-hover:fill-current" /> Trigger Threat
            </button>
          )}
          {state.currentPhase === GamePhase.PHASE_2 && (
            <button onClick={() => setState(prev => ({ ...prev, currentPhase: GamePhase.PRESENTING_2 }))} className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-500/20 transition-all active:scale-95">Final Pitch</button>
          )}
          {state.currentPhase === GamePhase.PRESENTING_2 && (
            <button onClick={() => setState(prev => ({ ...prev, currentPhase: GamePhase.SUMMARY }))} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-500/20 transition-all active:scale-95">Report</button>
          )}
        </div>
      </div>
    </div>
  );

  const renderPhase1 = () => (
    <div className="max-w-7xl mx-auto p-6 animate-in slide-in-from-bottom duration-700">
      <div className="mb-16 text-center relative max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="px-4 py-1 bg-blue-500/10 text-blue-400 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border border-blue-500/20">{state.scenario?.category}</span>
          <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border ${
            state.scenario?.difficulty === Difficulty.HARD ? 'bg-red-500/10 text-red-500 border-red-500/20' : 
            state.scenario?.difficulty === Difficulty.NORMAL ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 
            'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
          }`}>LV: {state.scenario?.difficulty}</span>
        </div>
        <h1 className="text-5xl font-black mb-6 text-white tracking-tight italic leading-tight">{state.scenario?.title}</h1>
        <div className="relative p-8 bg-slate-900/40 rounded-[2rem] border border-slate-800/50 shadow-inner">
          <p className="text-xl text-slate-300 leading-relaxed font-light italic">
            "{state.scenario?.description}"
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <SWOTCard icon={<Trophy />} color="blue" label="Strengths" items={state.scenario?.strengths || []} />
        <SWOTCard icon={<AlertTriangle />} color="amber" label="Weaknesses" items={state.scenario?.weaknesses || []} />
        <SWOTCard icon={<Lightbulb />} color="emerald" label="Opportunities" items={state.scenario?.opportunities || []} />
        <SWOTCard icon={<Target />} color="purple" label="Targets" items={state.scenario?.targets || []} />
      </div>

      <div className="bg-slate-800/40 p-12 rounded-[3rem] border border-slate-700/50 backdrop-blur-sm shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-700 pointer-events-none">
          <ShieldCheck size={240} />
        </div>
        <div className="relative z-10">
          <h3 className="text-2xl font-black text-white mb-10 flex items-center gap-4 uppercase tracking-tighter italic">
            <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500">
              <ShieldCheck size={28} />
            </div>
            Strategic Objectives
          </h3>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { label: "Phase Alpha", desc: "วิเคราะห์จุดแข็งเพื่อหาช่องทางบรรลุ Target โดยใช้ Opportunity ที่มีให้เกิดประโยชน์สูงสุด", color: "blue" },
              { label: "Phase Beta", desc: "วางแผนจัดการ Weaknesses ไม่ให้ขวางทางความสำเร็จ ออกแบบสถาปัตยกรรมที่ยืดหยุ่น", color: "amber" },
              { label: "Phase Gamma", desc: "เตรียมการนำเสนอ Solution ภายในเวลาที่กำหนด เน้นความคุ้มค่าและเทคนิคที่ทำได้จริง", color: "emerald" }
            ].map((mission, i) => (
              <div key={i} className="space-y-4 p-6 bg-slate-900/40 rounded-3xl border border-slate-800 hover:border-slate-700 transition-colors">
                <h4 className={`text-${mission.color}-400 font-black text-[10px] uppercase tracking-[0.3em]`}>{mission.label}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{mission.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const SWOTCard = ({ icon, color, label, items }: { icon: any, color: string, label: string, items: SWOTItem[] }) => {
    const cardThemes: Record<string, string> = {
      blue: 'border-blue-500/30 bg-gradient-to-b from-slate-800 to-slate-900',
      amber: 'border-amber-500/30 bg-gradient-to-b from-slate-800 to-slate-900',
      emerald: 'border-emerald-500/30 bg-gradient-to-b from-slate-800 to-slate-900',
      purple: 'border-purple-500/30 bg-gradient-to-b from-slate-800 to-slate-900',
    };
    
    const textColors: Record<string, string> = {
      blue: 'text-blue-400',
      amber: 'text-amber-400',
      emerald: 'text-emerald-400',
      purple: 'text-purple-400',
    };

    const bgColors: Record<string, string> = {
       blue: 'bg-blue-500/10',
       amber: 'bg-amber-500/10',
       emerald: 'bg-emerald-500/10',
       purple: 'bg-purple-500/10',
    };

    return (
      <div className={`p-8 rounded-[2rem] border-t-4 shadow-2xl flex flex-col h-full relative overflow-hidden group hover:-translate-y-1 transition-all duration-500 ${cardThemes[color]}`}>
          {/* Header */}
          <div className="flex items-center gap-4 mb-8 z-10">
              <div className={`p-3 rounded-xl border border-white/5 ${bgColors[color]} ${textColors[color]}`}>
                  {icon}
              </div>
              <h3 className={`font-black uppercase tracking-[0.2em] text-xs ${textColors[color]}`}>{label}</h3>
          </div>

          {/* Content */}
          <div className="space-y-6 z-10 flex-1">
              {items.map((item, i) => (
                  <div key={i} className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                       {/* Title */}
                      <h4 className="text-white font-bold text-lg mb-3 leading-tight flex items-center gap-2">
                          <span className="text-[10px] opacity-20 mr-1">0{i+1}</span>
                          {item.title}
                      </h4>
                      
                      {/* Description Box */}
                      <div className={`p-5 rounded-2xl border border-white/5 bg-slate-950/40 text-slate-300 text-sm leading-relaxed font-normal shadow-inner relative`}>
                          <Quote size={12} className={`absolute top-4 right-4 opacity-20 ${textColors[color]}`} />
                          {item.description}
                      </div>
                  </div>
              ))}
          </div>
          
          {/* Decorative Background Blob */}
          <div className={`absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-[60px] opacity-20 pointer-events-none ${bgColors[color].replace('/10', '/40')}`} />
      </div>
    );
  };

  const renderPhase2 = () => (
    <div className="max-w-6xl mx-auto p-6 animate-in zoom-in-95 duration-700">
      <div className="mb-12 p-12 bg-red-950/20 border-2 border-red-500/30 rounded-[3.5rem] relative overflow-hidden shadow-2xl shadow-red-500/10 animate-pulse-slow">
        <div className="absolute top-0 right-0 p-10 opacity-5 -rotate-12 pointer-events-none">
          <Skull size={320} />
        </div>
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="w-24 h-24 bg-red-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-red-600/50 animate-bounce">
              <Bomb size={48} className="text-white" />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-6xl font-black text-white uppercase tracking-tighter italic">Chaos Triggered</h1>
              <p className="text-red-400 font-mono tracking-[0.4em] text-xs uppercase mt-2">Critical structural failure imminent. Pivot required.</p>
            </div>
          </div>
          
          <div className={`grid gap-8 ${state.threats.length === 1 ? 'max-w-2xl mx-auto' : 'lg:grid-cols-2'}`}>
            {state.threats.map((threat, idx) => (
              <div key={idx} className="bg-slate-900/90 backdrop-blur-xl p-10 rounded-[2.5rem] border border-red-500/30 shadow-2xl flex flex-col relative group transition-all duration-500 hover:border-red-500/60 hover:translate-y-[-4px]">
                <div className="absolute top-0 right-0 p-6 text-red-500/10 font-black text-5xl italic tracking-tighter group-hover:text-red-500/20 transition-colors">#{idx+1}</div>
                <h3 className="text-3xl font-black text-red-500 mb-4 uppercase tracking-tight italic">{threat.title}</h3>
                <p className="text-red-100/80 text-base font-medium mb-8 leading-relaxed italic border-l-2 border-red-500/30 pl-6">"{threat.description}"</p>
                <div className="mt-auto pt-8 border-t border-red-500/10">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle size={14} className="text-red-500/60" />
                    <span className="text-[10px] font-black uppercase text-red-500/60 tracking-widest">Impact Analysis</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{threat.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-slate-800/60 backdrop-blur-md p-12 rounded-[3.5rem] border border-slate-700/50 shadow-2xl">
          <h3 className="text-2xl font-black text-white mb-10 flex items-center gap-4 uppercase tracking-tighter italic">
            <div className="w-12 h-12 bg-red-600/10 rounded-2xl flex items-center justify-center text-red-500">
              <Dices size={28} />
            </div>
            Damage Control
          </h3>
          <div className="grid sm:grid-cols-2 gap-10">
            {[
              { label: "Resource drain", desc: "อุปสรรคเหล่านี้ทำลายสมมติฐานเดิมข้อไหนบ้าง? เราต้องลด Scope ส่วนไหนเพื่อรักษาเป้าหมายหลัก?", color: "red" },
              { label: "Mitigation", desc: "ใช้จุดแข็งที่เหลืออยู่ในการแก้สถานการณ์อย่างไร? ทีมต้องการเครื่องมือหรือแผนสำรองอะไรเพิ่ม?", color: "blue" }
            ].map((item, i) => (
              <div key={i} className="space-y-4 p-8 bg-slate-900/60 rounded-[2rem] border border-slate-800 shadow-inner group">
                <h4 className={`text-${item.color}-500 font-black uppercase tracking-[0.3em] text-[10px]`}>{item.label}</h4>
                <p className="text-slate-400 leading-relaxed text-sm font-light italic opacity-80 group-hover:opacity-100 transition-opacity">"{item.desc}"</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-indigo-950/10 p-10 rounded-[3.5rem] border border-indigo-500/20 flex flex-col justify-center text-center shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <TrendingUp className="text-indigo-500 mx-auto mb-8 animate-pulse" size={64} />
          <h4 className="text-white font-black text-2xl mb-4 italic tracking-tighter uppercase">Rapid Pivot</h4>
          <p className="text-slate-500 text-sm leading-relaxed font-light">
            You have 5 minutes to adapt. <br/>Precision over speed.
          </p>
        </div>
      </div>
    </div>
  );

  const renderPresentation = (round: number) => (
    <div className="max-w-4xl mx-auto mt-24 text-center px-6 animate-in fade-in zoom-in duration-700">
      <div className="relative inline-block mb-12">
        <div className="absolute inset-0 bg-blue-600/20 blur-[60px] rounded-full" />
        <div className="relative w-32 h-32 bg-blue-600 rounded-[2.5rem] rotate-12 flex items-center justify-center shadow-2xl shadow-blue-600/50 animate-pulse">
          <Users size={64} className="text-white -rotate-12" />
        </div>
      </div>
      <h1 className="text-7xl font-black text-white mb-4 italic tracking-tighter uppercase leading-none">Showtime</h1>
      <p className="text-2xl text-slate-500 mb-20 uppercase tracking-[0.5em] font-black">Engagement Round {round}</p>
      
      <div className={`grid ${state.gameMode === GameMode.TWO_TEAMS ? 'md:grid-cols-2' : 'grid-cols-1 max-w-xl mx-auto'} gap-12`}>
        {[
          { team: state.teamA, color: "blue", align: "left" },
          { team: state.teamB, color: "emerald", align: "right" }
        ].slice(0, state.gameMode === GameMode.SINGLE ? 1 : 2).map((item, i) => (
          <div key={i} className={`p-16 bg-slate-800/80 backdrop-blur-xl rounded-[3.5rem] border-2 border-${item.color}-500/20 text-left shadow-2xl relative overflow-hidden group hover:border-${item.color}-500/50 transition-all duration-500 transform hover:scale-[1.02]`}>
            <div className={`absolute -right-12 -top-12 w-56 h-56 bg-${item.color}-500/5 rounded-full group-hover:scale-110 transition-transform duration-1000`} />
            <h3 className="text-5xl font-black text-white mb-8 tracking-tighter italic">{item.team}</h3>
            <div className={`h-2 w-24 bg-${item.color}-600 mb-10 rounded-full shadow-[0_0_15px_rgba(0,0,0,0.5)]`} />
            <p className="text-slate-400 text-xl leading-relaxed font-light italic opacity-70">
              {round === 1 ? 'Present your roadmap and architectural resilience strategy.' : 'Defend your pivot and show how your team survives the chaos.'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSummary = () => (
    <div className="max-w-6xl mx-auto p-8 mt-10 pb-32 animate-in slide-in-from-bottom duration-1000">
      <div className="text-center mb-20 relative">
        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-slate-900 border border-slate-700 text-blue-400 text-[11px] font-black uppercase tracking-[0.4em] mb-8">
          <ShieldCheck size={16} /> Mission Debriefing
        </div>
        <h1 className="text-8xl font-black text-white mb-4 italic tracking-tighter uppercase leading-none">Battle Log</h1>
        <p className="text-slate-500 uppercase tracking-[0.6em] font-black text-sm">Post-Simulation Analysis Report</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-slate-800 p-12 rounded-[4rem] border border-slate-700/50 shadow-2xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-12 text-blue-500/5 group-hover:text-blue-500/10 transition-colors duration-1000 pointer-events-none"><Trophy size={280}/></div>
            <h2 className="text-xl font-black text-blue-400 mb-10 flex items-center gap-4 uppercase tracking-[0.2em] italic">
              <ShieldCheck size={28} /> Context & Objectives
            </h2>
            <h3 className="text-4xl font-black text-white mb-6 tracking-tighter leading-tight italic">{state.scenario?.title}</h3>
            <div className="relative p-8 bg-slate-900/60 rounded-[2.5rem] border border-slate-700/50 shadow-inner mb-12">
              <p className="text-slate-300 text-lg leading-relaxed font-light italic">"{state.scenario?.description}"</p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { label: "Strategic Elements", color: "blue", data: [...(state.scenario?.strengths || []), ...(state.scenario?.targets || [])] },
                { label: "Risks & Opportunities", color: "purple", data: [...(state.scenario?.weaknesses || []), ...(state.scenario?.opportunities || [])] }
              ].map((section, idx) => ( section.data.length > 0 && 
                <div key={idx} className={`p-8 bg-slate-900/80 rounded-[2.5rem] border border-${section.color}-500/10 shadow-xl`}>
                  <div className={`text-${section.color}-500 uppercase tracking-[0.2em] mb-6 font-black text-[10px]`}>{section.label}</div>
                  <ul className="space-y-6">
                    {section.data.map((item, i) => (
                      <li key={i} className="flex flex-col gap-2 group/item">
                        <span className="text-white text-sm font-black uppercase tracking-tight flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full bg-${section.color}-500`} /> {item.title}
                        </span>
                        <span className="font-light text-xs text-slate-500 leading-relaxed pl-4 border-l border-slate-800 italic group-hover/item:text-slate-400 transition-colors">{item.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-red-950/10 p-12 rounded-[4rem] border border-red-500/20 shadow-2xl relative overflow-hidden h-full flex flex-col group">
            <div className="absolute bottom-0 right-0 p-12 text-red-500/5 group-hover:text-red-500/10 transition-colors duration-1000 pointer-events-none"><Skull size={200}/></div>
            <h2 className="text-xl font-black text-red-500 mb-10 flex items-center gap-4 uppercase tracking-[0.2em] italic">
              <Flame size={28} /> Threat Incident Log
            </h2>
            <div className="space-y-8 flex-1">
              {state.threats.map((t, idx) => (
                <div key={idx} className="p-8 bg-black/40 rounded-[2.5rem] border border-red-500/10 shadow-inner group/threat relative hover:border-red-500/20 transition-all">
                  <div className="absolute top-4 right-6 text-red-500/10 font-black text-2xl group-hover/threat:text-red-500/20 transition-colors">#{idx+1}</div>
                  <h4 className="text-white font-black uppercase text-base mb-3 tracking-tight italic">{t.title}</h4>
                  <p className="text-red-100/60 text-xs leading-relaxed italic mb-6">"{t.description}"</p>
                  <div className="bg-red-500/5 p-4 rounded-2xl border border-red-500/5">
                    <p className="text-slate-400 text-[10px] leading-relaxed uppercase font-black tracking-widest mb-1 text-red-500/40">Critical Impact</p>
                    <p className="text-slate-500 text-[10px] font-medium leading-relaxed">{t.impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 p-12 bg-slate-900/80 backdrop-blur-xl rounded-[4rem] border border-slate-700/50 shadow-2xl">
        <h3 className="text-2xl font-black text-white mb-12 uppercase tracking-[0.4em] text-center italic">Engagement Units</h3>
        <div className="flex flex-col md:flex-row gap-10">
          {[
            { name: state.teamA, label: state.gameMode === GameMode.SINGLE ? 'The Team' : 'Team Alpha', color: "blue", icon: <User size={32}/> },
            { name: state.teamB, label: 'Team Bravo', color: "emerald", icon: <Users size={32}/> }
          ].slice(0, state.gameMode === GameMode.SINGLE ? 1 : 2).map((team, i) => (
            <div key={i} className={`flex-1 p-12 bg-${team.color}-500/5 rounded-[3rem] border border-${team.color}-500/20 flex flex-col items-center text-center group hover:bg-${team.color}-500/10 transition-all duration-500 transform hover:scale-[1.02]`}>
              <div className={`w-20 h-20 bg-${team.color}-600 rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-${team.color}-600/50 group-hover:rotate-12 transition-transform duration-500 text-white`}>{team.icon}</div>
              <div className={`text-[11px] font-black text-${team.color}-500 uppercase tracking-[0.5em] mb-3`}>{team.label}</div>
              <div className="text-4xl font-black text-white tracking-tighter italic">{team.name}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 flex flex-col sm:flex-row gap-8">
        <button 
          onClick={() => setState(prev => ({ ...prev, currentPhase: GamePhase.LOBBY, scenario: null, threats: [] }))}
          className="flex-1 py-8 bg-slate-800 hover:bg-slate-700 text-white rounded-[2.5rem] font-black transition-all uppercase tracking-[0.4em] text-xs border border-slate-700 shadow-xl active:scale-98"
        >
          Reset Simulation
        </button>
        <button 
          onClick={() => window.print()}
          className="flex-1 py-8 bg-blue-600 hover:bg-blue-500 text-white rounded-[2.5rem] font-black transition-all uppercase tracking-[0.4em] text-xs shadow-2xl shadow-blue-500/30 active:scale-98"
        >
          Export Battle Report
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30 custom-scrollbar overflow-x-hidden">
      {state.currentPhase !== GamePhase.LOBBY && 
       state.currentPhase !== GamePhase.GENERATING_PHASE_1 && 
       state.currentPhase !== GamePhase.GENERATING_PHASE_2 && 
       renderHeader()}
      
      <main className="pb-32 px-6">
        {state.currentPhase === GamePhase.LOBBY && renderLobby()}
        {state.currentPhase === GamePhase.GENERATING_PHASE_1 && renderLoading("Architecting Scenario...")}
        {state.currentPhase === GamePhase.PHASE_1 && renderPhase1()}
        {state.currentPhase === GamePhase.PRESENTING_1 && renderPresentation(1)}
        {state.currentPhase === GamePhase.GENERATING_PHASE_2 && renderLoading("Simulating Entropy...")}
        {state.currentPhase === GamePhase.PHASE_2 && renderPhase2()}
        {state.currentPhase === GamePhase.PRESENTING_2 && renderPresentation(2)}
        {state.currentPhase === GamePhase.SUMMARY && renderSummary()}
      </main>

      {state.currentPhase !== GamePhase.LOBBY && state.currentPhase !== GamePhase.SUMMARY && (
        <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent flex justify-center gap-3 z-30">
          {[
            GamePhase.PHASE_1,
            GamePhase.PRESENTING_1,
            GamePhase.PHASE_2,
            GamePhase.PRESENTING_2
          ].map((p) => (
            <div 
              key={p}
              className={`h-2 rounded-full transition-all duration-700 ${
                state.currentPhase === p ? 'w-24 bg-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.6)]' : 'w-8 bg-slate-800'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
