'use client';

import React, { useState } from 'react';

type Department = 'Leadership' | 'Marketing' | 'Technology' | 'Production';

interface CrewMember {
  num: string;
  initial: string;
  name: string;
  role: string;
  archetype: string;
  bio: string;
  department: Department;
  photo?: string;
}

const CREW_MEMBERS: CrewMember[] = [
  // Leadership
  {
    num: '01',
    initial: 'K',
    name: 'Krupa',
    role: 'MD - Business & Strategy',
    archetype: 'The Vision Setter',
    bio: 'Sees where a brand can go and keeps everyone moving towards it.',
    department: 'Leadership',
  },
  {
    num: '02',
    initial: 'H',
    name: 'Hussain',
    role: 'MD - Operations',
    archetype: 'The Search Strategist',
    bio: 'Keeps operations on track and makes sure you show up when people search.',
    department: 'Leadership',
  },
  {
    num: '03',
    initial: 'D',
    name: 'Deep',
    role: 'MD - Tech',
    archetype: 'The Problem Solver',
    bio: 'Turns ideas into websites and apps that work smoothly and securely.',
    department: 'Leadership',
  },

  // Marketing
  {
    num: '04',
    initial: 'B',
    name: 'Bhavik',
    role: 'Marketing Technology Specialist',
    archetype: 'The Tech Brain',
    bio: 'Make the tools and tracking work, so campaigns run smoothly.',
    department: 'Marketing',
  },
  {
    num: '05',
    initial: 'G',
    name: 'Gaurav',
    role: 'Senior Designer & Editor',
    archetype: 'The Visual Storyteller',
    bio: 'Turns raw ideas into designs and edits that stop the scroll.',
    department: 'Marketing',
  },
  {
    num: '06',
    initial: 'M',
    name: 'Maher',
    role: 'Content Writer',
    archetype: 'The Word Planner',
    bio: 'Gives every idea structure, purpose and the right words.',
    department: 'Marketing',
  },
  {
    num: '07',
    initial: 'S',
    name: 'Sweta',
    role: 'Content Producer & Writer',
    archetype: 'The Idea Spark',
    bio: 'Finds the hook, shapes the story and brings it to life.',
    department: 'Marketing',
  },
  {
    num: '08',
    initial: 'P',
    name: 'Payal',
    role: 'Social Media Manager',
    archetype: 'The Momentum Keeper',
    bio: 'Leads your social presence and keeps it growing.',
    department: 'Marketing',
  },
  {
    num: '09',
    initial: 'D',
    name: 'Devika',
    role: 'Social Media Executive',
    archetype: 'The Schedule Keeper',
    bio: 'Get the right post out at the right time.',
    department: 'Marketing',
  },

  // Technology
  {
    num: '10',
    initial: 'S',
    name: 'Sanyam',
    role: 'Web Development Executive',
    archetype: 'The Web Builder',
    bio: 'Builds and maintains pages that keep your digital experience smooth.',
    department: 'Technology',
  },

  // Production
  {
    num: '11',
    initial: 'B',
    name: 'Bhaumik',
    role: 'Filmmaker',
    archetype: 'The Frame Master',
    bio: 'Captures your brand in its best light.',
    department: 'Production',
  },
  {
    num: '12',
    initial: 'J',
    name: 'Jalay',
    role: 'Creative Director & Content Lead',
    archetype: 'The Scene Setter',
    bio: 'Directs the shoot and makes every frame tell your story.',
    department: 'Production',
  },
];

const DEPARTMENTS: Department[] = ['Leadership', 'Marketing', 'Technology', 'Production'];

function CrewCard({ member }: { member: CrewMember }) {
  return (
    <article className="group flex items-center gap-3.5 p-3 rounded-xl border border-[var(--ln)] bg-[var(--cd)] hover:border-[var(--ac)]/60 transition-all duration-300">
      {/* Compact Portrait Photo Placeholder */}
      <div className="relative w-20 h-24 sm:w-[88px] sm:h-[104px] shrink-0 rounded-lg border border-[var(--ln)] bg-[var(--bg)] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,77,0,0.14)_0%,transparent_72%)] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Monogram & Portrait Silhouette Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span
            className="text-4xl font-extrabold leading-none tracking-tighter text-[var(--fg)]/[0.08] group-hover:text-[var(--ac)]/20 transition-colors duration-300"
            style={{ fontFamily: 'var(--d)' }}
          >
            {member.initial}
          </span>
          <svg
            viewBox="0 0 120 120"
            className="absolute w-14 h-14 text-[var(--fg)]/20 group-hover:text-[var(--ac)]/45 transition-colors duration-300"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="42" r="17" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M28 102 C28 78, 92 78, 92 102"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <span className="absolute top-1.5 left-2 font-mono text-[9px] font-bold text-[var(--ac)]">
          {member.num}
        </span>
      </div>

      {/* Member Info */}
      <div className="flex flex-col gap-1 min-w-0 flex-1">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--mut)] truncate">
          {member.archetype}
        </span>

        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 leading-tight">
          <h3
            className="text-base sm:text-lg font-bold tracking-tight text-[var(--fg)] group-hover:text-[var(--ac)] transition-colors"
            style={{ fontFamily: 'var(--d)' }}
          >
            {member.name}
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ac)] font-medium">
            · {member.role}
          </span>
        </div>

        <p
          className="text-xs text-[var(--mut)] leading-snug line-clamp-2"
          style={{ fontFamily: 'var(--b)' }}
        >
          {member.bio}
        </p>
      </div>
    </article>
  );
}

function DepartmentHeader({ title, count }: { title: string; count: number }) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--ln)] pb-1.5">
      <h3
        className="text-sm sm:text-base font-bold uppercase tracking-tight text-[var(--fg)]"
        style={{ fontFamily: 'var(--d)' }}
      >
        {title}
      </h3>
      <span className="font-mono text-[11px] text-[var(--ac)] tracking-widest">
        {String(count).padStart(2, '0')}
      </span>
    </div>
  );
}

export default function AboutCrew() {
  const [activeDept, setActiveDept] = useState<'All' | Department>('All');

  const leadership = CREW_MEMBERS.filter((m) => m.department === 'Leadership');
  const marketing = CREW_MEMBERS.filter((m) => m.department === 'Marketing');
  const technology = CREW_MEMBERS.filter((m) => m.department === 'Technology');
  const production = CREW_MEMBERS.filter((m) => m.department === 'Production');

  const filteredMembers =
    activeDept === 'All'
      ? CREW_MEMBERS
      : CREW_MEMBERS.filter((m) => m.department === activeDept);

  return (
    <section
      id="crew"
      className="relative w-full !py-12 sm:!py-16 !px-6 sm:!px-10 lg:!px-16 border-b border-[var(--ln)] bg-[var(--bg)] overflow-hidden"
      aria-label="Meet the onyt Crew"
    >
      <div className="max-w-[1440px] w-full !mx-auto flex flex-col gap-6 lg:gap-7">
        {/* Compact Heading & Department Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[var(--ln)] pb-4">
          <div className="flex flex-col gap-1.5">
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[var(--fg)] uppercase leading-[0.96]"
              style={{ fontFamily: 'var(--d)' }}
            >
              Meet the <span className="text-[var(--ac)]">onyt crew.</span>
            </h2>
            <p
              className="text-xs sm:text-sm text-[var(--mut)] leading-relaxed"
              style={{ fontFamily: 'var(--b)' }}
            >
              Different talents. Same obsession: making your brand stand out.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['All', ...DEPARTMENTS] as const).map((dept) => {
              const count =
                dept === 'All'
                  ? CREW_MEMBERS.length
                  : CREW_MEMBERS.filter((m) => m.department === dept).length;
              const isActive = activeDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setActiveDept(dept)}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[var(--ac)] text-white border-[var(--ac)]'
                      : 'bg-transparent text-[var(--mut)] border-[var(--ln)] hover:border-[var(--ac)] hover:text-[var(--fg)]'
                  }`}
                >
                  {dept} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* All View: Compact Single-Screen Department Rows */}
        {activeDept === 'All' ? (
          <div className="flex flex-col gap-5">
            {/* 01. Leadership (3) */}
            <div className="flex flex-col gap-3">
              <DepartmentHeader title="Leadership" count={leadership.length} />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {leadership.map((member) => (
                  <CrewCard key={member.num} member={member} />
                ))}
              </div>
            </div>

            {/* 02. Marketing (6) */}
            <div className="flex flex-col gap-3">
              <DepartmentHeader title="Marketing" count={marketing.length} />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {marketing.map((member) => (
                  <CrewCard key={member.num} member={member} />
                ))}
              </div>
            </div>

            {/* 03. Technology (1) + Production (2) in one 3-col row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-3.5">
              <div className="flex flex-col gap-3 lg:col-span-1">
                <DepartmentHeader title="Technology" count={technology.length} />
                <div className="grid grid-cols-1 gap-3.5">
                  {technology.map((member) => (
                    <CrewCard key={member.num} member={member} />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-2">
                <DepartmentHeader title="Production" count={production.length} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {production.map((member) => (
                    <CrewCard key={member.num} member={member} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Single Department Filtered View */
          <div className="flex flex-col gap-3">
            <DepartmentHeader title={activeDept} count={filteredMembers.length} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredMembers.map((member) => (
                <CrewCard key={member.num} member={member} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
