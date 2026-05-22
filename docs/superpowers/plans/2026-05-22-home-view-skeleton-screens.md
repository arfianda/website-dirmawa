# Home View Skeleton Screens Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement CSS-only skeleton screens in the Home (Beranda) view to show loading placeholders for Hero, Statistics, Main Services, and News/Agenda sections while content is loading.

**Architecture:** Use Tailwind CSS utilities with animate-pulse to create skeleton screens that mimic the layout of each section. Add loading state tracking in the HomeView component and conditionally render skeleton screens when data is fetching.

**Tech Stack:** React, TypeScript, Tailwind CSS

---
### Task 1: Create loading state hooks in HomeView

**Files:**
- Modify: `src/components/HomeView.tsx`

- [ ] **Step 1: Add loading state variables**

```typescript
import React, { useState } from 'react';
import { TabId, News } from '@/types';
import { HERO_IMAGE, NEWS_LIST, AGENDA_LIST } from '@/data';
// ... existing imports

export default function HomeView({ setActiveTab, onSearchGlobal, setSelectedUkmId }: HomeViewProps) {
  const [selectedNews, setSelectedNews] = useState<News | null>(null);
  
  // Loading states for skeleton screens
  const [isHeroLoading, setIsHeroLoading] = useState(true);
  const [isStatsLoading, setIsStatsLoading] = useState(true);
  const [isServicesLoading, setIsServicesLoading] = useState(true);
  const [isNewsLoading, setIsNewsLoading] = useState(true);
```

- [ ] **Step 2: Simulate loading delays with useEffect**

```typescript
  // Simulate loading delays for demo purposes
  // In a real app, these would be set based on actual data fetching
  React.useEffect(() => {
    // Simulate staggered loading times
    const heroTimer = setTimeout(() => setIsHeroLoading(false), 800);
    const statsTimer = setTimeout(() => setIsStatsLoading(false), 1200);
    const servicesTimer = setTimeout(() => setIsServicesLoading(false), 1000);
    const newsTimer = setTimeout(() => setIsNewsLoading(false), 1500);

    return () => {
      clearTimeout(heroTimer);
      clearTimeout(statsTimer);
      clearTimeout(servicesTimer);
      clearTimeout(newsTimer);
    };
  }, []);
```

- [ ] **Step 3: Commit the changes**

```bash
git add src/components/HomeView.tsx
git commit -m "feat(home): add loading state hooks for skeleton screens"
```

### Task 2: Implement Hero section skeleton screen

**Files:**
- Modify: `src/components/HomeView.tsx`

- [ ] **Step 1: Create Hero section skeleton component**

```typescript
  // Hero section with skeleton loading
  {isHeroLoading ? (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      {/* Decorative background image skeleton */}
      <div className="absolute inset-0">
        <div 
          className="h-full w-full bg-gradient-to-r from-slate-800 via-slate-900 to-slate-950 animate-pulse"
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-2xl space-y-6">
          {/* Skeleton for logo and title */}
          <div className="space-y-4">
            {/* Logo skeleton */}
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-700/50 animate-pulse" />
            
            {/* Title skeleton */}
            <div className="space-y-3">
              <div className="h-4 w-32 bg-slate-700/50 rounded animate-pulse" />
              <div className="h-4 w-48 bg-slate-700/50 rounded animate-pulse" />
              <p className="h-6 w-60 bg-slate-700/50 rounded animate-pulse" />
            </div>
          }
          
          {/* Skeleton for quick actions */}
          <div className="flex flex-wrap gap-3.5 pt-4">
            <div className="flex items-center space-x-2 rounded-xl bg-slate-700/50 px-6 py-3.5 text-sm font-bold text-slate-300 animate-pulse">
              <span className="w-20 h-4 bg-slate-700/50 rounded animate-pulse" />
              <span className="h-4 w-4 bg-slate-700/50 rounded animate-pulse" />
            </div>
            <div className="flex items-center space-x-2 rounded-xl bg-slate-700/50 px-6 py-3.5 text-sm font-bold text-slate-300 animate-pulse">
              <span className="w-28 h-4 bg-slate-700/50 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  ) : (
```

- [ ] **Step 2: Keep original Hero section content (to be completed in next task)**

```typescript
    // Original Hero section content will go here
    <section className="relative overflow-hidden bg-slate-900 text-white">
      {/* ... original content ... */}
    </section>
  )}
```

- [ ] **Step 3: Commit the changes**

```bash
git add src/components/HomeView.tsx
git commit -m "feat(home): implement hero section skeleton screen"
```

### Task 3: Implement Statistics section skeleton screen

**Files:**
- Modify: `src/components/HomeView.tsx`

- [ ] **Step 1: Create Statistics section skeleton component**

```typescript
  {/* 2. Headline Statistics Section */}
  {isStatsLoading ? (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Four statistic card skeletons */}
        <div className="group relative overflow-hidden rounded-2xl bg-slate-700/50 p-6 animate-pulse" />
        <div className="group relative overflow-hidden rounded-2xl bg-slate-700/50 p-6 animate-pulse" />
        <div className="group relative overflow-hidden rounded-2xl bg-slate-700/50 p-6 animate-pulse" />
        <div className="group relative overflow-hidden rounded-2xl bg-slate-700/50 p-6 animate-pulse" />
      </div>
    </section>
  ) : (
    // Original Statistics section content will go here
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
      {/* ... original content ... */}
    </section>
  )}
```

- [ ] **Step 2: Commit the changes**

```bash
git add src/components/HomeView.tsx
git commit -m "feat(home): implement statistics section skeleton screen"
```

### Task 4: Implement Main Services section skeleton screen

**Files:**
- Modify: `src/components/HomeView.tsx`

- [ ] **Step 1: Create Main Services section skeleton component**

```typescript
  {/* 3. Layanan Utama - Bento Grid */}
  {isServicesLoading ? (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-2">
        {/* Skeleton for section title */}
        <div className="h-8 w-48 bg-slate-700/50 rounded mx-auto animate-pulse" />
        <p className="h-4 w-60 bg-slate-700/50 rounded mx-auto animate-pulse" />
      </div>
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* Four bento card skeletons */}
        <div className="md:col-span-8 overflow-hidden rounded-2xl bg-slate-700/50 p-8 flex flex-col justify-between animate-pulse min-h-[300px]" />
        <div className="md:col-span-4 rounded-2xl bg-slate-700/50 p-8 flex flex-col justify-between animate-pulse min-h-[300px]" />
        <div className="md:col-span-4 rounded-2xl bg-slate-700/50 p-8 flex flex-col justify-between animate-pulse min-h-[300px]" />
        <div className="md:col-span-8 overflow-hidden rounded-2xl bg-slate-700/50 p-8 flex flex-col justify-between animate-pulse min-h-[300px]" />
      </div>
    </section>
  ) : (
    // Original Main Services section content will go here
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
      {/* ... original content ... */}
    </section>
  )}
```

- [ ] **Step 2: Commit the changes**

```bash
git add src/components/HomeView.tsx
git commit -m "feat(home): implement main services section skeleton screen"
```

### Task 5: Implement News and Agenda section skeleton screen

**Files:**
- Modify: `src/components/HomeView.tsx`

- [ ] **Step 1: Create News and Agenda section skeleton component**

```typescript
  {/* 4. Berita Terbaru & Pengumuman */}
  {isNewsLoading ? (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Main News Columns skeleton */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="h-5 w-5 bg-slate-700/50 rounded animate-pulse" />
              <h2 className="text-xl font-bold tracking-tight text-slate-700/50 animate-pulse" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* News card skeletons */}
            <div className="group cursor-pointer rounded-xl bg-slate-700/50 border-none overflow-hidden shadow-none animate-pulse" />
            <div className="group cursor-pointer rounded-xl bg-slate-700/50 border-none overflow-hidden shadow-none animate-pulse" />
            <div className="group cursor-pointer rounded-xl bg-slate-700/50 border-none overflow-hidden shadow-none animate-pulse" />
            <div className="group cursor-pointer rounded-xl bg-slate-700/50 border-none overflow-hidden shadow-none animate-pulse" />
          </div>
        </div>
        
        {/* Agenda & Event Column skeleton */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center space-x-2.5">
            <div className="h-5 w-5 bg-slate-700/50 rounded animate-pulse" />
            <h2 className="text-xl font-bold tracking-tight text-slate-700/50 animate-pulse" />
          </div>
          
          <div className="rounded-2xl border-none bg-slate-700/50 p-6 space-y-5 shadow-none">
            {/* Agenda item skeletons */}
            <div className="relative flex items-start space-x-4 border-none pb-4 last:border-0 last:pb-0 animate-pulse" />
            <div className="relative flex items-start space-x-4 border-none pb-4 last:border-0 last:pb-0 animate-pulse" />
            <div className="relative flex items-start space-x-4 border-none pb-4 last:border-0 last:pb-0 animate-pulse" />
            <div className="relative flex items-start space-x-4 border-none pb-4 last:border-0 last:pb-0 animate-pulse" />
          </div>
          
          {/* Quick Informative Banner skeleton */}
          <div className="rounded-xl bg-slate-700/50 p-5 border-none space-y-3 animate-pulse" />
        </div>
      </div>
    </section>
  ) : (
    // Original News and Agenda section content will go here
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* ... original content ... */}
    </section>
  )}
```

- [ ] **Step 2: Commit the changes**

```bash
git add src/components/HomeView.tsx
git commit -m "feat(home): implement news and agenda section skeleton screen"
```

### Task 6: Refactor and optimize loading states

**Files:**
- Modify: `src/components/HomeView.tsx`

- [ ] **Step 1: Consolidate loading states into a single object (optional refactor)**

```typescript
  // Instead of multiple useState hooks, use a single loading state object
  const [loadingStates, setLoadingStates] = useState({
    hero: true,
    stats: true,
    services: true,
    news: true
  });
```

- [ ] **Step 2: Update useEffect to set loading states**

```typescript
  React.useEffect(() => {
    // Simulate staggered loading times
    const timers = [
      setTimeout(() => setLoadingStates(prev => ({ ...prev, hero: false })), 800),
      setTimeout(() => setLoadingStates(prev => ({ ...prev, stats: false })), 1200),
      setTimeout(() => setLoadingStates(prev => ({ ...prev, services: false })), 1000),
      setTimeout(() => setLoadingStates(prev => ({ ...prev, news: false })), 1500)
    ];

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);
```

- [ ] **Step 3: Update conditional rendering to use loadingStates object**

```typescript
  {/* Example for Hero section */}
  {loadingStates.hero ? (
    // skeleton content
  ) : (
    // original content
  )}
```

- [ ] **Step 4: Commit the changes**

```bash
git add src/components/HomeView.tsx
git commit -m "feat(home): refactor loading states for better maintainability"
```

### Task 7: Add proper data fetching simulation (optional enhancement)

**Files:**
- Modify: `src/components/HomeView.tsx`

- [ ] **Step 1: Replace timeout-based loading with actual data fetching simulation**

```typescript
  // Replace the useEffect with actual data fetching logic
  const fetchHomeData = async () => {
    // Simulate API calls
    await new Promise(resolve => setTimeout(resolve, 800)); // Hero
    setIsHeroLoading(false);
    
    await new Promise(resolve => setTimeout(resolve, 400)); // Stats
    setIsStatsLoading(false);
    
    await new Promise(resolve => setTimeout(resolve, 200)); // Services
    setIsServicesLoading(false);
    
    await new Promise(resolve => setTimeout(resolve, 500)); // News
    setIsNewsLoading(false);
  };

  React.useEffect(() => {
    fetchHomeData();
  }, []);
```

- [ ] **Step 2: Commit the changes**

```bash
git add src/components/HomeView.tsx
git commit -m "feat(home): improve loading simulation with sequential data fetching"
```

### Task 8: Test and verify implementation

**Files:**
- Modify: `src/components/HomeView.tsx`

- [ ] **Step 1: Test skeleton screens appear on initial load**

```bash
# Manual verification steps:
# 1. Run the development server: npm run dev
# 2. Visit localhost:3000
# 3. Verify skeleton screens appear in all four sections
# 4. Verify content loads after appropriate delays
# 5. Check responsive behavior on different screen sizes
```

- [ ] **Step 2: Verify no console errors**

```bash
# Check browser console for any errors or warnings
```

- [ ] **Step 3: Commit final changes**

```bash
git add src/components/HomeView.tsx
git commit -m "feat(home): complete skeleton screens implementation and testing"
```

## Implementation Notes:

1. **CSS-only approach**: Using Tailwind's `animate-pulse` utility with background gradients to create smooth skeleton loading effects
2. **Staggered loading**: Different sections load at different times to simulate realistic data fetching scenarios
3. **Accessibility**: Skeleton screens maintain proper spacing and layout, reducing layout shift
4