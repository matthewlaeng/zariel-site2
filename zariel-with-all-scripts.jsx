import React, { useState } from 'react';
import { 
  Menu, X, ArrowRight, TrendingUp, ShieldCheck, Layers, Calendar, Instagram, Video,
  Target, Zap, DollarSign, AlertTriangle, Copy, Check, Sparkles, MessageCircle, User, Users,
  LayoutDashboard, CalendarDays, Megaphone, FileText, MessageSquare, Wrench, PenTool, Mic
} from 'lucide-react';

export default function ZarielGrowthStrategy() {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [activeTab, setActiveTab] = useState({
    calendar: 'jan',
    cta: 'engagement',
    toolkit: 'bios'
  });

  const navItems = [
    { id: 'home', label: 'Executive Summary', icon: LayoutDashboard },
    { id: 'organic-calendar', label: 'Organic Calendar', icon: CalendarDays },
    { id: 'paid-strategy', label: 'Paid Ads Strategy', icon: Megaphone },
    { id: 'memo', label: 'Full Strategy Memo', icon: FileText },
    { id: 'cta-library', label: 'CTA Library', icon: MessageSquare },
    { id: 'growth-toolkit', label: 'Growth Toolkit', icon: Wrench },
    { id: 'script-generator', label: 'Script Writer', icon: PenTool }
  ];

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  // Sidebar Component
  const Sidebar = ({ isMobile = false }) => (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold tracking-tighter text-gray-900">
          ZARIEL <span className="text-blue-600">&</span> CO.
        </h1>
        <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">
          Growth Strategy Q1 2026
        </p>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors rounded-lg ${
                isActive
                  ? 'bg-blue-600 text-gray-900'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="p-6 border-t border-gray-200">
        <div className="text-xs text-gray-500">
          <p className="font-bold text-gray-900">Status: DRAFT</p>
          <p className="mt-1">Last Updated: Jan 23, 2026</p>
        </div>
      </div>
    </div>
  );

  // Home Page
  const HomePage = () => (
    <div className="space-y-12">
      <section className="space-y-6">
        <div className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold bg-blue-600 text-gray-900 uppercase tracking-wider">
          Executive Summary
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight text-gray-900">
          Q1 2026 Growth Strategy: <br className="hidden md:block" />
          <span className="text-gray-500">Test, Validate, Scale.</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
          A data-driven roadmap for Zariel & Co. to build a scalable customer acquisition engine targeting <strong className="text-gray-900">Entrepreneurs & Freelancers</strong>. Balancing organic authority with disciplined paid media to drive membership growth.
        </p>
        
        <div className="flex flex-wrap gap-4 pt-4">
          <button onClick={() => navigateTo('organic-calendar')} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-gray-900 rounded-lg font-medium transition-colors flex items-center gap-2">
            View Organic Calendar <ArrowRight className="h-4 w-4" />
          </button>
          <button onClick={() => navigateTo('paid-strategy')} className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg font-medium transition-colors flex items-center gap-2">
            View Paid Strategy <TrendingUp className="h-4 w-4" />
          </button>
        </div>
      </section>

      <div className="h-px w-full bg-gray-200" />

      <section className="grid md:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 border-t-4 border-t-blue-600 rounded-lg p-6 shadow-sm">
          <ShieldCheck className="h-8 w-8 text-blue-600 mb-4" />
          <h3 className="text-xl font-bold mb-3 text-gray-900">Budget Protection</h3>
          <p className="text-gray-600">
            Zero spend on unproven content. Every ad is validated by 72+ hours of organic data. Aggressive 24-48h kill criteria for underperformers.
          </p>
        </div>

        <div className="bg-white border border-gray-200 border-t-4 border-t-blue-600 rounded-lg p-6 shadow-sm">
          <Layers className="h-8 w-8 text-blue-600 mb-4" />
          <h3 className="text-xl font-bold mb-3 text-gray-900">Staggered Launch</h3>
          <p className="text-gray-600">
            Instagram first (Week 2 Feb) to validate the "Business Owner" offer. TikTok second (Week 3 Feb) to test high-volume hooks. Avoids spreading budget too thin.
          </p>
        </div>

        <div className="bg-white border border-gray-200 border-t-4 border-t-blue-600 rounded-lg p-6 shadow-sm">
          <TrendingUp className="h-8 w-8 text-blue-600 mb-4" />
          <h3 className="text-xl font-bold mb-3 text-gray-900">Scalable Growth</h3>
          <p className="text-gray-600">
            Short 7-15 day testing cycles create a repeatable "Creative Flywheel". Learnings from Q1 set the stage for aggressive scaling in Q2.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Projected Q1 Impact</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Organic Posts', value: '80+' },
            { label: 'Paid Cycles', value: '6' },
            { label: 'Est. Budget', value: '$1.8k+' },
            { label: 'Target ROI', value: '3.5x' }
          ].map((metric, idx) => (
            <div key={idx} className="p-6 bg-gray-50 border border-gray-200 rounded-lg">
              <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">{metric.label}</p>
              <p className="text-4xl font-bold text-gray-900">{metric.value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  // Organic Calendar Page - Full Year 2026 (Q1-Q4)
  const OrganicCalendarPage = () => {
    const months = [
      { id: 'jan', label: 'January', quarter: 'Q1', theme: 'Foundation' },
      { id: 'feb', label: 'February', quarter: 'Q1', theme: 'Testing' },
      { id: 'mar', label: 'March', quarter: 'Q1', theme: 'Scaling' },
      { id: 'apr', label: 'April', quarter: 'Q2', theme: 'Spring Growth' },
      { id: 'may', label: 'May', quarter: 'Q2', theme: 'Community' },
      { id: 'jun', label: 'June', quarter: 'Q2', theme: 'Mid-Year Push' },
      { id: 'jul', label: 'July', quarter: 'Q3', theme: 'Summer Optimization' },
      { id: 'aug', label: 'August', quarter: 'Q3', theme: 'Momentum' },
      { id: 'sep', label: 'September', quarter: 'Q3', theme: 'Q4 Prep' },
      { id: 'oct', label: 'October', quarter: 'Q4', theme: 'Authority' },
      { id: 'nov', label: 'November', quarter: 'Q4', theme: 'Year-End Sprint' },
      { id: 'dec', label: 'December', quarter: 'Q4', theme: 'Reflection' }
    ];

    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter">Organic Content Calendar</h1>
          <p className="text-xl text-gray-600">Full Year 2026 Posting Schedule & Content Mix</p>
        </div>

        {/* Strategy Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="flex items-center gap-2 font-bold text-lg">
                <Instagram className="h-5 w-5" /> Instagram Strategy
              </h3>
              <span className="px-3 py-1 bg-gray-100 rounded text-sm">4 Posts / Week</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Focus</span>
                <span className="font-medium">Authority & Education</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cadence</span>
                <span className="font-medium">Mon, Wed, Fri, Sun</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Key Goal</span>
                <span className="font-medium">High Save Rate (&gt;1.5%)</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="flex items-center gap-2 font-bold text-lg">
                <Video className="h-5 w-5" /> TikTok Strategy
              </h3>
              <span className="px-3 py-1 bg-gray-100 rounded text-sm">4 Posts / Week</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Focus</span>
                <span className="font-medium">Testing Hooks & Virality</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cadence</span>
                <span className="font-medium">Tue, Thu, Sat, Sun</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Key Goal</span>
                <span className="font-medium">Watch Time (&gt;50%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Month Navigation */}
        <div className="space-y-6">
          <div className="flex gap-2 border-b border-gray-200 overflow-x-auto pb-2">
            {months.map((month) => (
              <button
                key={month.id}
                onClick={() => setActiveTab({ ...activeTab, calendar: month.id })}
                className={`px-4 py-2 font-medium transition-colors whitespace-nowrap text-sm ${
                  activeTab.calendar === month.id
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {month.label}
              </button>
            ))}
          </div>

          {/* Q1: JANUARY */}
          {activeTab.calendar === 'jan' && (
            <div className="space-y-8">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q1 - January: Foundation Building</h2>
                <p className="text-gray-600">Focus: Establishing authority, building systems, setting yearly trajectory</p>
              </div>

              {/* Week 1 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 1: Jan 5 - Jan 11</h3>
                <p className="text-gray-600 mb-4">New Year Kickoff - Setting Intentions</p>
                <div className="bg-yellow-50 p-4 rounded-md mb-4 border border-yellow-200">
                  <h4 className="font-bold text-yellow-800 flex items-center gap-2 mb-2">💡 Strategic Focus</h4>
                  <p className="text-sm text-yellow-700">Capitalize on New Year energy. Goal-setting content performs exceptionally well.</p>
                </div>
                <div className="mb-4 text-sm text-gray-600">
                  <span className="bg-yellow-50 px-2 py-1 rounded text-yellow-900 font-medium mr-2">Flexible Options</span>
                  Choose the format (Reel, Carousel, Tweet) that feels easiest for you that day.
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> 2026 Business Goals Framework</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Year Planning Template</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Fresh Start Mindset</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Community Q&A</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> POV: New Year Goals</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Resolution Reality Check</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Fresh Start Hook Test</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Weekend Motivation</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Week 2 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 2: Jan 12 - Jan 18</h3>
                <p className="text-gray-600 mb-4">Systems & Process Building</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Systems Over Motivation</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Process Documentation</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Automation Framework</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Behind the Scenes</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> POV: Building Systems</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Productivity Hack</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Relatable Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Weekend Engagement</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Week 3 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 3: Jan 19 - Jan 25</h3>
                <p className="text-gray-600 mb-4">Authority Building</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Expert Positioning</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Case Study Share</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Industry Insights</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Ask Me Anything</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Quick Win Tutorial</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Myth Busting</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Viral Value Attempt</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Community Post</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Week 4 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 4: Jan 26 - Feb 1</h3>
                <p className="text-gray-600 mb-4">Month-End Review & February Prep</p>
                <div className="bg-yellow-50 p-4 rounded-md mb-4 border border-yellow-200">
                  <h4 className="font-bold text-yellow-800 flex items-center gap-2 mb-2">💡 Strategic Upgrade: The "Double Down" Rule</h4>
                  <p className="text-sm text-yellow-700"><strong>Don't be afraid to post the same thing twice.</strong> If a topic works, remake it 2 weeks later.</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> January Wins Recap</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Lessons Learned</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> February Preview</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Community Celebration</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Month Recap Hook</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> What's Next Teaser</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Weekend Wrap-Up</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> New Month Energy</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Continue with remaining months... I'll add Feb, Mar and show the pattern for remaining quarters */}

          {/* Q1: FEBRUARY */}
          {activeTab.calendar === 'feb' && (
            <div className="space-y-8">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q1 - February: Testing & Validation</h2>
                <p className="text-gray-600">Focus: Testing hooks, validating content formats, beginning paid cycles</p>
              </div>

              {/* Week 5 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 5: Feb 2 - Feb 8</h3>
                <p className="text-gray-600 mb-4">Hook Testing Intensifies</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Authority Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Educational Carousel</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Founder Story</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Community Engagement</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> New Hook Format Test</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Trend-Jacking</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> High-Energy Hook</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Weekend Viral Attempt</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Week 6 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 6: Feb 9 - Feb 15</h3>
                <p className="text-gray-600 mb-4">Paid Cycle 1 Begins 🔥</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> 🚀 Paid Cycle 1 Start</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Social Proof Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Valentine's Angle (Feb 14)</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Weekend Post</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> 🚀 Paid Cycle 1 Start</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Spark Ad Candidate</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Rapid Iteration</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Viral Attempt</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Week 7 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 7: Feb 16 - Feb 22</h3>
                <p className="text-gray-600 mb-4">Optimization Week - Dual Cycles</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> 🚀 Paid Cycle 2 Start</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Organic Testing</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Authority Post</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Community Focus</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Organic Testing</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> 🚀 Paid Cycle 2 Start</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Scale Winning Hooks</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Weekend Content</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Week 8 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 8: Feb 23 - Mar 1</h3>
                <p className="text-gray-600 mb-4">Month-End Analysis & March Prep</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> February Wins</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Data Insights Share</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> March Preview</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Q1 Progress Check</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Month Recap</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Lessons Learned</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> March Teaser</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Transition Content</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Q1: MARCH */}
          {activeTab.calendar === 'mar' && (
            <div className="space-y-8">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q1 - March: Scaling & Growth</h2>
                <p className="text-gray-600">Focus: Scaling what works, aggressive testing, Q1 strong finish</p>
              </div>

              {/* Week 9 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 9: Mar 2 - Mar 8</h3>
                <p className="text-gray-600 mb-4">Scale Mode Begins 🔥</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> 🚀 Paid Cycle 3 Start</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Scale Proven Formats</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Authority Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Community Post</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> 🚀 Paid Cycle 3 Start</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Max Scale Testing</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Aggressive Iteration</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Weekend Scale</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Week 10 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 10: Mar 9 - Mar 15</h3>
                <p className="text-gray-600 mb-4">Mid-March Push</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Case Study Feature</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Educational Series</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Social Proof</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Weekend Engagement</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Hook Variation Test</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Trend Capitalize</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> POV Series</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Community Content</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Week 11 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 11: Mar 16 - Mar 22</h3>
                <p className="text-gray-600 mb-4">Spring Momentum</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Spring Refresh Theme</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Growth Insights</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Client Wins</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Q1 Reflection</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> New Format Test</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Behind Scenes</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Weekend Value</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Engagement Post</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Week 12-13 */}
              <div className="border-l-2 border-blue-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 12-13: Mar 23 - Apr 5</h3>
                <p className="text-gray-600 mb-4">Q1 Close & Q2 Transition</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Instagram className="h-4 w-4"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Q1 Results Share</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> March Wrap-Up</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Q2 Goals Preview</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> April Kickoff</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2 flex items-center gap-2"><Video className="h-4 w-4"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Quarter Recap</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Top Performing Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Fresh Start Energy</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Q2 Teaser</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Q2: APRIL */}
          {activeTab.calendar === 'apr' && (
            <div className="space-y-8">
              <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q2 - April: Spring Growth & Renewal</h2>
                <p className="text-gray-600">Focus: Fresh content angles, spring themes, renewed energy</p>
              </div>

              <div className="border-l-2 border-green-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 14: Apr 6 - Apr 12</h3>
                <p className="text-gray-600 mb-4">Q2 Kickoff - Spring Energy</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Instagram className="h-4 w-4 inline"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Spring Refresh Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Renewal Themes</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Growth Strategies</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Community Check-in</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Video className="h-4 w-4 inline"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Spring POV Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Fresh Hook Tests</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Seasonal Angle</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Weekend Content</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-sm text-gray-600 italic p-4 bg-gray-50 border-l-2 border-gray-300">
                💡 Weeks 15-17 continue with spring themes, tax season content (mid-April), and Earth Day angles (Apr 22)
              </div>
            </div>
          )}

          {/* Q2: MAY */}
          {activeTab.calendar === 'may' && (
            <div className="space-y-8">
              <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q2 - May: Community & Momentum</h2>
                <p className="text-gray-600">Focus: Community building, engagement, Memorial Day themes</p>
              </div>

              <div className="border-l-2 border-green-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 18: May 4 - May 10</h3>
                <p className="text-gray-600 mb-4">Community Focus Month</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Instagram className="h-4 w-4 inline"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Community Spotlight</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Member Success Story</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Engagement Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Interactive Post</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Video className="h-4 w-4 inline"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Community POV</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Behind the Community</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Member Feature</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Engagement Hook</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-sm text-gray-600 italic p-4 bg-gray-50 border-l-2 border-gray-300">
                💡 Weeks 19-22 continue with community themes, Mother's Day content (May 11), and Memorial Day (May 25)
              </div>
            </div>
          )}

          {/* Q2: JUNE */}
          {activeTab.calendar === 'jun' && (
            <div className="space-y-8">
              <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q2 - June: Mid-Year Push</h2>
                <p className="text-gray-600">Focus: Half-year review, summer prep, Q2 strong finish</p>
              </div>

              <div className="border-l-2 border-green-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 23: Jun 1 - Jun 7</h3>
                <p className="text-gray-600 mb-4">Summer Kickoff & Mid-Year Check</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Instagram className="h-4 w-4 inline"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Mid-Year Review</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> H1 2026 Wins</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Summer Strategy</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Q2 Reflection</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Video className="h-4 w-4 inline"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Half-Year POV</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Summer Themes</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Mid-Year Hook</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Q3 Teaser</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-sm text-gray-600 italic p-4 bg-gray-50 border-l-2 border-gray-300">
                💡 Weeks 24-26 continue with summer content, Father's Day (Jun 15), and Q2 wrap-up
              </div>
            </div>
          )}

          {/* Q3: JULY */}
          {activeTab.calendar === 'jul' && (
            <div className="space-y-8">
              <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q3 - July: Summer Optimization</h2>
                <p className="text-gray-600">Focus: Lighter themes, vacation content, maintaining momentum</p>
              </div>

              <div className="border-l-2 border-orange-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 27: Jul 6 - Jul 12</h3>
                <p className="text-gray-600 mb-4">Q3 Launch - Summer Strategy</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Instagram className="h-4 w-4 inline"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> July 4th Recap</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Summer Work-Life Balance</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Vacation Mode Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Weekend Summer Vibes</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Video className="h-4 w-4 inline"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Summer POV Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Light Relatable Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Weekend Hook</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Summer Engagement</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-sm text-gray-600 italic p-4 bg-gray-50 border-l-2 border-gray-300">
                💡 Weeks 28-30 continue with summer optimization, maintaining presence during vacation season
              </div>
            </div>
          )}

          {/* Q3: AUGUST */}
          {activeTab.calendar === 'aug' && (
            <div className="space-y-8">
              <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q3 - August: Momentum Building</h2>
                <p className="text-gray-600">Focus: Back-to-business energy, Q4 prep begins</p>
              </div>

              <div className="border-l-2 border-orange-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 31: Aug 3 - Aug 9</h3>
                <p className="text-gray-600 mb-4">August Momentum</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Instagram className="h-4 w-4 inline"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Back to Business</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Momentum Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Q4 Prep Begins</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Strategic Planning</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Video className="h-4 w-4 inline"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Back to Work POV</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Momentum Hooks</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Planning Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Community Re-engagement</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-sm text-gray-600 italic p-4 bg-gray-50 border-l-2 border-gray-300">
                💡 Weeks 32-35 continue building momentum toward Q4, back-to-school themes
              </div>
            </div>
          )}

          {/* Q3: SEPTEMBER */}
          {activeTab.calendar === 'sep' && (
            <div className="space-y-8">
              <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q3 - September: Q4 Preparation</h2>
                <p className="text-gray-600">Focus: Strategic positioning for year-end push</p>
              </div>

              <div className="border-l-2 border-orange-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 36: Sep 1 - Sep 7</h3>
                <p className="text-gray-600 mb-4">September Strategy - Q4 Ready</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Instagram className="h-4 w-4 inline"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Labor Day Recap</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Q4 Planning Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Strategy Sessions</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Goal Setting</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Video className="h-4 w-4 inline"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Q4 Prep POV</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Planning Hooks</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Strategy Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Q4 Launch Energy</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-sm text-gray-600 italic p-4 bg-gray-50 border-l-2 border-gray-300">
                💡 Weeks 37-39 focus on Q3 wrap-up and Q4 preparation strategy
              </div>
            </div>
          )}

          {/* Q4: OCTOBER */}
          {activeTab.calendar === 'oct' && (
            <div className="space-y-8">
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q4 - October: Authority Positioning</h2>
                <p className="text-gray-600">Focus: Thought leadership, year-end authority building</p>
              </div>

              <div className="border-l-2 border-purple-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 40: Oct 5 - Oct 11</h3>
                <p className="text-gray-600 mb-4">Q4 Launch - Final Quarter Push</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Instagram className="h-4 w-4 inline"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Q4 Kickoff Authority</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Thought Leadership</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Expert Positioning</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Industry Insights</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Video className="h-4 w-4 inline"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Authority POV</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Expert Takes</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Leadership Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Value Drops</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-sm text-gray-600 italic p-4 bg-gray-50 border-l-2 border-gray-300">
                💡 Weeks 41-44 continue authority building, Halloween content (Oct 31)
              </div>
            </div>
          )}

          {/* Q4: NOVEMBER */}
          {activeTab.calendar === 'nov' && (
            <div className="space-y-8">
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q4 - November: Year-End Sprint</h2>
                <p className="text-gray-600">Focus: Black Friday prep, gratitude themes, strong finish</p>
              </div>

              <div className="border-l-2 border-purple-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 45: Nov 2 - Nov 8</h3>
                <p className="text-gray-600 mb-4">November Intensity Begins</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Instagram className="h-4 w-4 inline"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> Sprint Mode Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Gratitude Themes Begin</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Year-End Push</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Black Friday Prep</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Video className="h-4 w-4 inline"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Sprint POV</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Urgency Hooks</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> BFCM Teaser</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Deal Prep</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-sm text-gray-600 italic p-4 bg-gray-50 border-l-2 border-gray-300">
                💡 Weeks 46-48 include Thanksgiving (Nov 27), Black Friday/Cyber Monday campaigns, gratitude content
              </div>
            </div>
          )}

          {/* Q4: DECEMBER */}
          {activeTab.calendar === 'dec' && (
            <div className="space-y-8">
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-6">
                <h2 className="text-2xl font-bold">Q4 - December: Reflection & 2027 Planning</h2>
                <p className="text-gray-600">Focus: Year-end wrap, 2026 wins, 2027 vision</p>
              </div>

              <div className="border-l-2 border-purple-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 49: Dec 1 - Dec 7</h3>
                <p className="text-gray-600 mb-4">December Transition</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Instagram className="h-4 w-4 inline"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> 2026 Year Recap Begins</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> Wins Celebration</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Lessons Learned</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Gratitude Post</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Video className="h-4 w-4 inline"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Year Recap POV</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> Behind the Year</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Reflection Hook</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> Thanks Content</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-l-2 border-purple-500 pl-6 py-2">
                <h3 className="text-2xl font-bold">Week 50-52: Dec 8 - Dec 31</h3>
                <p className="text-gray-600 mb-4">Year-End & 2027 Preview</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Instagram className="h-4 w-4 inline"/> Instagram</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">MON</span> 2026 By the Numbers</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">WED</span> 2027 Vision Teaser</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">FRI</span> Holiday Content</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> New Year Prep</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 border border-gray-200">
                    <div className="font-bold mb-2"><Video className="h-4 w-4 inline"/> TikTok</div>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">TUE</span> Year in Review</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">THU</span> 2027 Goals POV</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SAT</span> Holiday Hook</li>
                      <li><span className="font-mono text-xs bg-white px-2 py-1 border mr-2">SUN</span> New Year Energy</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-md border border-blue-200 mt-4">
                <h4 className="font-bold text-blue-900 mb-2">🎉 Congrats on completing the 2026 content calendar!</h4>
                <p className="text-sm text-blue-800">
                  This comprehensive 52-week framework provides structure while maintaining flexibility. Remember: consistency beats perfection. Adapt these themes to what resonates with your audience throughout the year.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Paid Strategy Page
  const PaidStrategyPage = () => (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tighter">Paid Ads Strategy</h1>
        <p className="text-xl text-gray-600">Data-Driven Testing & Scaling (7-15 Day Cycles)</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { icon: Target, title: 'Validation First', desc: 'Never boost unproven content. Minimum 72 hours of organic data required before spend.' },
          { icon: Zap, title: 'Fast Kill', desc: 'Kill underperformers within 24-48 hours. If CPC >$1.50 or CPL >$70 (TikTok), cut immediately.' },
          { icon: DollarSign, title: 'Staggered Launch', desc: 'Instagram first (lower risk), TikTok second (higher upside). Don\'t split budget too early.' }
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="bg-white/50 border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-bold flex items-center gap-2 mb-3">
                <Icon className="h-5 w-5 text-blue-600" /> {item.title}
              </h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">Budget Allocation Scenarios</h2>
        <div className="space-y-6">
          {[
            { tier: 'Tier 1: Conservative ($1,700 total)', focus: 'Validation', ig: '$900', tt: '$950', igPct: '40%', ttPct: '60%' },
            { tier: 'Tier 2: Moderate ($2,000 total)', focus: 'Growth', ig: '$900', tt: '$1,600', igPct: '36%', ttPct: '64%' },
            { tier: 'Tier 3: Aggressive ($3,700 total)', focus: 'Scale', ig: '$1,700', tt: '$2,000', igPct: '45%', ttPct: '55%' }
          ].map((budget, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>{budget.tier}</span>
                <span className="text-gray-600">Focus: {budget.focus}</span>
              </div>
              <div className="h-4 w-full bg-gray-100 overflow-hidden flex">
                <div className="h-full bg-blue-600" style={{ width: budget.igPct }} />
                <div className="h-full bg-blue-500/50" style={{ width: budget.ttPct }} />
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>Instagram: {budget.ig}</span>
                <span>TikTok: {budget.tt}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Kill Criteria (Immediate Action)</h2>
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-white text-gray-600 uppercase text-xs font-medium">
              <tr>
                <th className="px-4 py-3">Platform</th>
                <th className="px-4 py-3">Metric</th>
                <th className="px-4 py-3">Kill Threshold</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {[
                { platform: 'Instagram', metric: 'CPM', threshold: '> $25.00' },
                { platform: 'Instagram', metric: 'CTR', threshold: '< 0.8%' },
                { platform: 'TikTok', metric: 'CPM', threshold: '> $1.50 (CPC)' },
                { platform: 'TikTok', metric: 'Cost/Engagement', threshold: '> $70.00 (CPL)' }
              ].map((row, idx) => (
                <tr key={idx} className="bg-gray-50">
                  <td className="px-4 py-3 font-medium">{row.platform}</td>
                  <td className="px-4 py-3">{row.metric}</td>
                  <td className="px-4 py-3 text-red-600 font-bold">{row.threshold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="bg-red-50/20 border border-red-300 rounded-lg p-4 flex gap-3">
        <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-red-700">Critical Rule</p>
          <p className="text-sm text-gray-700 mt-1">
            Do not scale budget until a creative has survived the 48-hour kill window and maintained metrics below these thresholds.
          </p>
        </div>
      </div>
    </div>
  );

  // Memo Page
  const MemoPage = () => (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tighter">Full Strategy Memo</h1>
        <p className="text-xl text-gray-600">Comprehensive analysis and recommendations.</p>
      </div>

      <div className="prose prose-invert max-w-none space-y-6">
        <h2 className="text-3xl font-bold">Executive Summary</h2>
        <p className="text-gray-700 leading-relaxed">
          This growth strategy provides Zariel & Co. with a clear, data-driven roadmap for Q1 2026, balancing organic content creation with a disciplined paid media approach. The core objective is to build a scalable and budget-protected system for acquiring customers and establishing brand authority on Instagram and TikTok.
        </p>

        <h3 className="text-2xl font-bold mt-8">Why This Calendar Makes Sense</h3>
        <p className="text-gray-700 leading-relaxed">
          The proposed calendar is built on a <strong>staggered, test-and-scale methodology</strong>. We begin with Instagram paid ads in early February (Week 2) to leverage the platform's established audience and higher conversion rates, ensuring early wins and validating the paid strategy with minimal risk.
        </p>

        <h3 className="text-2xl font-bold mt-8">How It Protects Budget</h3>
        <p className="text-gray-700 leading-relaxed">Budget protection is paramount. This strategy employs several key safeguards:</p>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li><strong>Organic-First Validation</strong>: No ad budget is spent on unproven content. Every boosted post is selected based on at least 72 hours of strong organic performance data.</li>
          <li><strong>Rapid Testing Cycles</strong>: Short 7–15 day paid cycles prevent over-investment in underperforming assets.</li>
          <li><strong>Staggered Platform Launch</strong>: By not launching paid ads on both platforms simultaneously, we avoid spreading the budget too thin.</li>
        </ol>

        <h3 className="text-2xl font-bold mt-8">How It Sets Up for Scalable Growth</h3>
        <p className="text-gray-700 leading-relaxed">
          This plan is designed for long-term, scalable growth by establishing a repeatable process through a Creative Flywheel, Data-Driven Scaling, and Platform Synergy.
        </p>
      </div>
    </div>
  );

  // CTA Library Page
  const CTALibraryPage = () => {
    const CTACard = ({ id, text, label }) => (
      <div className="bg-white/30 p-4 rounded-lg border border-gray-200 flex justify-between items-start gap-4 group hover:bg-white/50 transition-colors">
        <div className="space-y-1">
          {label && <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{label}</span>}
          <p className="text-sm md:text-base font-medium leading-relaxed">"{text}"</p>
        </div>
        <button 
          className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-gray-100 rounded"
          onClick={() => copyToClipboard(text, id)}
        >
          {copiedId === id ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>
    );

    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter">CTA Library</h1>
          <p className="text-xl text-gray-600">
            Copy-paste hooks for every stage of the funnel. Match the CTA to your content's goal.
          </p>
        </div>

        <div className="flex gap-2 border-b border-gray-200">
          {[
            { id: 'engagement', label: '🟢 Engagement' },
            { id: 'leadgen', label: '🟡 Lead Gen' },
            { id: 'sales', label: '🔴 Membership Sales' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab({ ...activeTab, cta: tab.id })}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab.cta === tab.id
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab.cta === 'engagement' && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
            <div>
              <h3 className="text-xl font-bold mb-2">Engagement & Growth</h3>
              <p className="text-sm text-gray-600 mb-4">Best for viral hooks, relatable memes, and broad advice. Goal: Algorithm love.</p>
            </div>
            <div className="grid gap-4">
              <CTACard id="e1" text="Double tap if you needed to hear this today." />
              <CTACard id="e2" text="Save this for when you're stuck on pricing." />
              <CTACard id="e3" text="Follow @ZarielAndCo for daily business truths." />
              <CTACard id="e4" text="Send this to your freelancer friend who needs a raise." />
              <CTACard id="e5" text="Which one are you: A or B? Let me know in the comments." />
            </div>
          </div>
        )}

        {activeTab.cta === 'leadgen' && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
            <div>
              <h3 className="text-xl font-bold mb-2">Lead Generation</h3>
              <p className="text-sm text-gray-600 mb-4">Best for educational carousels and resource drops. Goal: Start a DM conversation.</p>
            </div>
            <div className="grid gap-4">
              <CTACard id="l1" text="Comment 'SYSTEMS' and I'll DM you our free scaling checklist." label="Automation Trigger" />
              <CTACard id="l2" text="DM me 'GROWTH' if you're stuck at $5k/month." label="Direct Outreach" />
              <CTACard id="l3" text="Have a specific question about your rates? Drop it below, I'm answering everyone today." label="Community Building" />
              <CTACard id="l4" text="Want the template I used in this video? Link in bio to grab it for free." label="Lead Magnet" />
            </div>
          </div>
        )}

        {activeTab.cta === 'sales' && (
          <div className="space-y-6">
            {[
              { tier: 'Tier 1: Creator Membership ($500)', desc: 'For early-career creators needing studio access & community.', ctas: [
                { id: 's1', text: 'Stop creating alone. Get studio access + a community of 5k+ creators. Link in bio to join Tier 1.' },
                { id: 's2', text: 'Ready to take your content seriously? Our Creator Membership gives you the gear and the network. Apply today.' }
              ]},
              { tier: 'Tier 2: Innovator Membership ($5,000)', desc: 'For advanced creators ready to scale to $25k/mo.', ctas: [
                { id: 's3', text: 'You\'re good at your craft, but you need a business partner. Let us handle the scaling. Apply for our Innovator Tier.' },
                { id: 's4', text: 'This is what happens when you stop freelancing and start building. Tier 2 members get 1-on-1 mentorship. DM \'INNOVATOR\' to chat.' }
              ]},
              { tier: 'Tier 3: Visionary Partners ($25,000)', desc: 'For established media companies seeking capital & distribution.', ctas: [
                { id: 's5', text: 'Scaling a media company? We fund and partner with Visionaries. If you\'re ready for capital and distribution, let\'s talk. Link in bio.' }
              ]}
            ].map((tier, idx) => (
              <div key={idx} className="bg-white border-l-4 border-l-blue-600 rounded-lg p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold mb-2">{tier.tier}</h3>
                  <p className="text-sm text-gray-600">{tier.desc}</p>
                </div>
                <div className="grid gap-4">
                  {tier.ctas.map(cta => <CTACard key={cta.id} {...cta} />)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Growth Toolkit Page
  const GrowthToolkitPage = () => {
    const ToolkitCard = ({ id, title, content }) => (
      <div className="bg-white/30 p-6 rounded-lg border border-gray-200 group hover:bg-white/50 transition-colors relative">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-bold text-lg">{title}</h3>
          <button 
            className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-gray-100 rounded"
            onClick={() => copyToClipboard(content, id)}
          >
            {copiedId === id ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
        <div className="bg-gray-50 p-4 rounded border border-gray-200/50 font-mono text-sm whitespace-pre-wrap">
          {content}
        </div>
      </div>
    );

    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter">Growth Toolkit</h1>
          <p className="text-xl text-gray-600">
            Optimized assets for Zariel & Co and Good Chef Co. Copy, paste, grow.
          </p>
        </div>

        <div className="flex gap-2 border-b border-gray-200">
          {[
            { id: 'bios', label: 'Perfect Bios', icon: User },
            { id: 'hooks', label: 'Viral Hooks', icon: Sparkles },
            { id: 'automation', label: 'Automation', icon: MessageCircle }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab({ ...activeTab, toolkit: tab.id })}
                className={`px-6 py-3 font-medium transition-colors flex items-center gap-2 ${
                  activeTab.toolkit === tab.id
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="h-4 w-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab.toolkit === 'bios' && (
          <div className="grid md:grid-cols-2 gap-6">
            <ToolkitCard 
              id="bio1" 
              title="Zariel & Co (The Authority)"
              content={`Zariel & Co | Growth for Creators\n🚀 Scaling Freelancers to CEOs.\n🏢 Studio Access • Funding • Mentorship\n🤝 Community of 5k+ Builders\n👇 Apply for Membership\n[LinkTree/Website]`}
            />
            <ToolkitCard 
              id="bio2" 
              title="Good Chef Co (The Incubator)"
              content={`Good Chef Co | Culinary Incubator\n👨‍🍳 Turning Chefs into Owners.\n🍽️ Test Kitchen • Funding • Events\n📍 Sacramento, CA\n👇 Launch Your Food Concept\n[Link to Application]`}
            />
          </div>
        )}

        {activeTab.toolkit === 'hooks' && (
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold mb-2">Zariel & Co (Business/Mindset)</h3>
                <p className="text-sm text-gray-600">Scroll-stoppers for entrepreneurs.</p>
              </div>
              <div className="grid gap-4">
                <ToolkitCard id="h1" title="Pricing Hook" content="Stop charging hourly. Do this instead." />
                <ToolkitCard id="h2" title="Value Hook" content="The exact email template I used to land a $10k client." />
                <ToolkitCard id="h3" title="Contrarian Hook" content="Unpopular opinion: You don't need more followers, you need a better offer." />
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold mb-2">Good Chef Co (Culinary/Food)</h3>
                <p className="text-sm text-gray-600">Scroll-stoppers for chefs and foodies.</p>
              </div>
              <div className="grid gap-4">
                <ToolkitCard id="h4" title="Aspirational Hook" content="POV: You quit your line cook job to start your own brand." />
                <ToolkitCard id="h5" title="Mistake Hook" content="The biggest mistake chefs make when opening a restaurant." />
                <ToolkitCard id="h6" title="BTS Hook" content="Behind the scenes of a sold-out pop-up dinner." />
              </div>
            </div>
          </div>
        )}

        {activeTab.toolkit === 'automation' && (
          <div className="bg-white border-l-4 border-l-blue-600 rounded-lg p-6 space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-2">ManyChat Strategy: Comment-to-DM</h3>
              <p className="text-sm text-gray-600">Turn comments into qualified leads 24/7.</p>
            </div>
            <div className="grid gap-4">
              <div className="bg-gray-100/20 p-4 rounded border border-gray-200">
                <h4 className="font-bold mb-2">1. The Trigger</h4>
                <p className="text-sm text-gray-600">Tell people to comment a specific keyword (e.g., "SCALE", "CHEF", "MENU").</p>
              </div>
              <div className="bg-gray-100/20 p-4 rounded border border-gray-200">
                <h4 className="font-bold mb-2">2. The Automation</h4>
                <p className="text-sm text-gray-600">ManyChat instantly replies to the comment ("Sent you the info! 🔥") and sends a DM.</p>
              </div>
              <div className="bg-gray-100/20 p-4 rounded border border-gray-200">
                <h4 className="font-bold mb-2">3. The DM Flow (Script)</h4>
                <div className="space-y-2 text-sm font-mono bg-gray-50 p-3 rounded border border-gray-200/50">
                  <p><span className="text-blue-600 font-bold">Bot:</span> "Hey! Saw you wanted the scaling checklist. Here it is: [Link]. Btw, are you currently freelancing or running an agency?"</p>
                  <p><span className="text-gray-600 font-bold">User:</span> "Freelancing."</p>
                  <p><span className="text-blue-600 font-bold">Bot:</span> "Awesome. We have a specific guide for freelancers looking to hit $10k/mo. Want me to send that too?"</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Script Generator Page  
  const ScriptGeneratorPage = () => {
    const [scriptActiveTab, setScriptActiveTab] = useState('education');
    const [platform, setPlatform] = useState('instagram');
    const [durationFilter, setDurationFilter] = useState('all');
    const [hideFilmed, setHideFilmed] = useState(false);
    const [selectedTags, setSelectedTags] = useState(new Set());
    
    // Comprehensive script data with all categories
    // ALL 344 scripts from the original file
    const allScripts = [
  { id: "e1", title: "The Pricing Trap", type: "Pricing", category: "education", content: `Stop charging hourly.\nIt’s the fastest way to hit a ceiling.\nWhen you charge by the hour,\nyou are punished for being fast.\nThe better you get, the less you make.\nThat doesn’t make sense.\nShift to value-based pricing.\nCharge for the result, not the clock.\nIf you can solve a $10,000 problem in one hour,\nthat hour is worth $10,000.\nPrice the destination.\nNot the drive.` },
  { id: "e2", title: "The 'Full Stack' Myth", type: "Focus", category: "education", content: `You don’t need to be good at everything.\nYou just need to be good at one thing.\nAnd good at hiring for the rest.\nThe "full stack" freelancer is a myth.\nIt’s just a fancy word for "exhausted."\nPick your lane.\nMaster it.\nDelegate the rest.\nSpecialists get paid.\nGeneralists get tired.` },
  { id: "e3", title: "Client Red Flags", type: "Boundaries", category: "education", content: `If a client asks for a discount on day one,\nrun.\nThey aren’t looking for value.\nThey are looking for a bargain.\nAnd bargain hunters are the most demanding clients.\nThey will drain your energy.\nAnd they will never be satisfied.\nSave your "yes" for the clients who respect your price.\nBecause the price is the filter.\nHigh prices attract serious people.` },
  { id: "e4", title: "The Portfolio Mistake", type: "Sales", category: "education", content: `Your portfolio is not a museum.\nIt’s a sales deck.\nStop showing everything you’ve ever done.\nOnly show what you want to do more of.\nIf you hate designing logos,\ntake the logos off your site.\nClients buy what they see.\nCurate your past.\nTo control your future.` },
  { id: "e5", title: "Systems Over Motivation", type: "Mindset", category: "education", content: `Motivation is a feeling.\nSystems are a guarantee.\nYou don’t need to "feel" like working.\nYou just need a process that starts without you.\nA checklist.\nA template.\nA calendar.\nAmateurs wait for inspiration.\nPros just get to work.\nBuild the system.\nTrust the process.` },
  { id: "e6", title: "The Follow-Up Rule", type: "Sales", category: "education", content: `The money is in the follow-up.\nMost freelancers send one proposal.\nAnd then they wait.\nAnd wait.\nAnd then they give up.\nBut the client isn’t ignoring you.\nThey are just busy.\nSend a friendly nudge.\n"Just bumping this to the top of your inbox."\nIt’s not annoying.\nIt’s professional.\nPersistence is a service.` },
  { id: "e7", title: "Niching Down", type: "Strategy", category: "education", content: `Don't be a generalist.\nBe a specialist.\n"I do marketing" is weak.\n"I help dentists get more patients" is strong.\nWhen you speak to everyone,\nyou speak to no one.\nPick a niche.\nOwn it.\nBecome the go-to expert.\nThat is how you scale.` },
  { id: "e8", title: "The Deposit Rule", type: "Finance", category: "education", content: `Never start work without a deposit.\n50% upfront.\nNon-negotiable.\nIt filters out the bad clients.\nIf they won't pay the deposit,\nthey won't pay the final invoice.\nProtect your cash flow.\nProtect your time.\nGet the money first.` },
  { id: "e9", title: "Fire Your Worst Client", type: "Growth", category: "education", content: `You know that client.\nThe one who emails at midnight.\nThe one who complains about everything.\nFire them.\nToday.\nThey are taking up space.\nSpace for a good client.\nYou can't grow if you are weighed down.\nCut the dead weight.` },
  { id: "e10", title: "Value Ladder", type: "Sales", category: "education", content: `Don't just sell one thing.\nHave a ladder.\nA free lead magnet.\nA low-ticket offer.\nA high-ticket service.\nWalk them up the steps.\nBuild trust at $50.\nBefore you ask for $5,000.\nMake it easy to say yes.` },
  { id: "e11", title: "The 'No' Power", type: "Mindset", category: "education", content: `Stop saying yes to everything.\nYes is a debt.\nNo is an asset.\nEvery time you say yes to a cheap client,\nYou say no to a premium one.\nProtect your time.\nIt’s the only inventory you have.` },
  { id: "e12", title: "The 80/20 Audit", type: "Strategy", category: "education", content: `Look at your client list.\n20% of them give you 80% of your headaches.\nFire them.\nToday.\nYou will lose 20% of your revenue.\nBut you will gain 80% of your peace.\nAnd that space?\nFill it with the good ones.` },
  { id: "e13", title: "Skill vs. Business", type: "Mindset", category: "education", content: `Being good at design is a skill.\nSelling design is a business.\nThey are not the same.\nYou can be the best designer in the world.\nAnd be broke.\nStop learning new tools.\nStart learning sales.` },
  { id: "e14", title: "The Portfolio Trap", type: "Sales", category: "education", content: `Clients don’t care about your portfolio.\nThey care about their problem.\nStop showing them pretty pictures.\nShow them results.\n"I made this logo" is weak.\n"I increased their sales by 20%" is strong.\nSell the outcome.` },
  { id: "e15", title: "Pricing Psychology", type: "Pricing", category: "education", content: `Never send a round number.\n$5,000 feels like a guess.\n$5,250 feels like a calculation.\nSpecific numbers build trust.\nRound numbers build doubt.\nBe precise.\nGet paid.` },
  { id: "e16", title: "The Follow-Up Rule", type: "Sales", category: "education", content: `The money is in the follow-up.\nMost freelancers stop after one email.\nBe the annoying one.\n"Just bumping this."\n"Checking in."\n"Did you see this?"\nUntil they say no,\nThe answer is maybe.\nChase it.` },
  { id: "e17", title: "Niching Down", type: "Strategy", category: "education", content: `“I do everything for everyone.”\nThat means you do nothing for no one.\nBe the expert.\nNot the generalist.\n“I build websites for dentists.”\nNow you are the only choice.\nNarrow your focus.\nWiden your wallet.` },
  { id: "e18", title: "The 'Free' Work Myth", type: "Mindset", category: "education", content: `Never work for free.\n“It’s good exposure.”\nPeople die of exposure.\nIf they can’t pay money,\nThey must pay in data.\nTestimonials. Referrals. Case studies.\nValue for value.\nAlways.` },
  { id: "e19", title: "Speed Wins", type: "Strategy", category: "education", content: `Clients love quality.\nBut they are addicted to speed.\nIf you can do it in 2 days instead of 2 weeks,\nYou can charge double.\nSpeed is a feature.\nMarket it.` },
  { id: "e20", title: "The Contract Save", type: "Legal", category: "education", content: `Never start without a deposit.\n50% upfront.\nNon-negotiable.\nIt filters out the tire kickers.\nIf they won’t pay the deposit,\nThey won’t pay the invoice.\nProtect yourself.` },
  { id: "e21", title: "The 'Expert' Trap", type: "Mindset", category: "education", content: `You don’t need to know everything.\nYou just need to know more than the client.\nThat’s it.\nStop over-studying.\nStart solving.\nYou are already the expert to them.` },
  { id: "e22", title: "Value Ladder", type: "Strategy", category: "education", content: `Don’t just sell one thing.\nHave a free thing.\nA cheap thing.\nAnd an expensive thing.\nWalk them up the ladder.\nStart small.\nEarn trust.\nThen sell big.` },
  { id: "e23", title: "The 'Why' Question", type: "Sales", category: "education", content: `When a client asks for a feature,\nAsk “Why?”\n“I want a blue button.”\n“Why?”\n“Because I want more clicks.”\nNow you know the real goal.\nSolve the goal.\nNot the request.` },
  { id: "e24", title: "Firing Clients", type: "Boundaries", category: "education", content: `Firing a bad client feels better than signing a new one.\nIt clears space.\nIt removes stress.\nIt tells the universe you have standards.\nDon’t be afraid to fire.\nIt’s growth.` },
  { id: "e25", title: "The 'One Thing'", type: "Focus", category: "education", content: `What is the ONE thing that moves the needle today?\nDo that first.\nEverything else is noise.\nDon’t clear your inbox.\nClear your priority.\nFocus is a superpower.` },
  { id: "e26", title: "Imperfect Action", type: "Mindset", category: "education", content: `Done is better than perfect.\nPerfect is a myth.\nIt’s an excuse to hide.\nShip the ugly version.\nGet feedback.\nIterate.\nYou can’t steer a parked car.` },
  { id: "e27", title: "The 'Help' Mindset", type: "Sales", category: "education", content: `Selling isn’t taking.\nSelling is helping.\nIf you have the solution,\nit is your duty to sell it.\nDon’t be shy.\nBe helpful.\nAnd charge for it.` },
  { id: "e28", title: "Content is an Asset", type: "Marketing", category: "education", content: `A post isn’t just for today.\nIt’s an asset.\nIt works for you while you sleep.\nBuild a library of assets.\nNot a feed of noise.\nCompound interest applies to content too.` },
  { id: "e29", title: "The 'Cheap' Client", type: "Sales", category: "education", content: `Cheap clients are the most expensive.\nThey want the most time.\nThey complain the most.\nThey refer other cheap clients.\nRaise your prices.\nTo filter out the noise.` },
  { id: "e30", title: "The Proposal Myth", type: "Sales", category: "education", content: `Stop sending proposals.\nPresent them.\nGet on a call.\nWalk them through it.\nAnswer objections live.\nSending a PDF is hoping.\nPresenting is selling.` },
  { id: "e31", title: "The 'Busy' Badge", type: "Mindset", category: "education", content: `Being busy isn't a badge of honor.\nIt's a sign of poor planning.\nIf you are always busy,\nyou aren't effective.\nSlow down.\nPrioritize.\nDo less, better.` },
  { id: "e32", title: "The Referral Engine", type: "Growth", category: "education", content: `Don't wait for referrals.\nAsk for them.\n"Who else do you know?"\nMake it part of your offboarding.\nHappy clients want to help.\nGive them permission.` },
  { id: "e33", title: "The 'No' Filter", type: "Boundaries", category: "education", content: `If it's not a 'Hell Yeah',\nit's a no.\nDon't fill your calendar with 'maybe'.\nLeave space for the great opportunities.\nEmpty space is potential.\nClutter is a trap.` },
  { id: "e34", title: "The Specialist Premium", type: "Pricing", category: "education", content: `General doctors make okay money.\nBrain surgeons make millions.\nBe the surgeon.\nSolve a specific, painful problem.\nThe more specific the pain,\nthe higher the price.` },
  { id: "e35", title: "The 'Scope Creep' Killer", type: "Management", category: "education", content: `Client asks for "one small change"?\nSay yes.\nBut send an invoice.\n"Happy to do that. It's $150."\nThey will either pay it,\nor stop asking.\nBoundaries require a price tag.` },
  { id: "e36", title: "The Newsletter Asset", type: "Marketing", category: "education", content: `Social media is rented land.\nEmail is owned land.\nAlgorithm changes?\nYou lose your audience.\nEmail list?\nYou own it forever.\nMove them from the feed to the inbox.` },
  { id: "e37", title: "The 'About You' Page", type: "Marketing", category: "education", content: `Your 'About' page isn't about you.\nIt's about them.\nDon't say "I am a designer."\nSay "I help you sell more."\nMake the client the hero.\nYou are just the guide.` },
  { id: "e38", title: "The Daily Rate", type: "Pricing", category: "education", content: `Stop charging by the project.\nTry a day rate.\n"I am yours for 8 hours. $2,000."\nWe do as much as we can.\nNo scope creep.\nNo endless revisions.\nJust focused work.\nClients love the speed.` },
  { id: "e39", title: "The 'Good Enough' Launch", type: "Product", category: "education", content: `Reid Hoffman said:\n"If you aren't embarrassed by your first version,\nyou launched too late."\nStop polishing.\nShip it.\nThe market will tell you what to fix.\nYou can't improve what doesn't exist.` },
  { id: "e40", title: "The Case Study Formula", type: "Marketing", category: "education", content: `Problem. Agitation. Solution. Result.\nThat is the formula.\n"Client had X problem."\n"It was costing them Y."\n"We did Z."\n"Now they make $$$."\nTell the story.\nSell the result.` },
  { id: "e41", title: "The 'Free' Consultation", type: "Sales", category: "education", content: `Stop doing free strategy calls.\nCall it a "Discovery Call."\n15 minutes.\nTo see if we are a fit.\nIf they want strategy,\nthey pay.\nDon't give away the medicine for free.` },
  { id: "e42", title: "The Recurring Revenue", type: "Finance", category: "education", content: `Feast and famine kills freelancers.\nYou need a retainer.\nMaintenance.\nCoaching.\nHosting.\nSomething that pays every month.\nStabilize your income.\nSleep better.` },
  { id: "e43", title: "The 'I Don't Know'", type: "Integrity", category: "education", content: `It is okay to say "I don't know."\n"I don't know, but I will find out."\nClients respect honesty.\nThey hate BS.\nBe real.\nTrust is built on truth.` },
  { id: "e44", title: "The 3-Tier Proposal", type: "Sales", category: "education", content: `Always offer 3 options.\n1. The "Band-Aid" (Cheap).\n2. The "Cure" (Standard).\n3. The "Transformation" (Premium).\nMost will pick the middle.\nSome will pick the top.\nNever leave money on the table.` },
  { id: "e45", title: "The 'Ghosting' Client", type: "Sales", category: "education", content: `Client stopped replying?\nSend the 'Magic Email'.\n"Since I haven't heard back, I assume this project is no longer a priority. I'll close the file."\nThey will reply in 10 minutes.\nPeople hate losing things.\nEven open files.` },
  { id: "e46", title: "The Personal Brand", type: "Marketing", category: "education", content: `People buy from people.\nNot logos.\nShow your face.\nTell your story.\nBe a human.\nIn a world of AI,\nhumanity is the premium.` },
  { id: "e47", title: "The 'No' Weekend", type: "Health", category: "education", content: `You are not an ER doctor.\nNo email is an emergency.\nTurn off notifications on weekends.\nTrain your clients.\nIf you answer on Sunday,\nthey will expect you on Sunday.\nSet the boundary.` },
  { id: "e48", title: "The 'Why' Layer", type: "Sales", category: "education", content: `Ask "Why" 5 times.\nGet to the root cause.\nClient: "I need a website."\nYou: "Why?"\nClient: "To look professional."\nYou: "Why?"\nClient: "To get investors."\nBoom.\nNow you are selling investment-readiness.\nNot a website.` },
  { id: "e49", title: "The Testimonial Video", type: "Social Proof", category: "education", content: `Text testimonials are good.\nVideo is better.\nAsk your best client for 30 seconds on Zoom.\n"What was life like before?"\n"What is it like now?"\nRaw.\nReal.\nUnbeatable.` },
  { id: "e50", title: "The 'Competitor' Fear", type: "Mindset", category: "education", content: `Don't worry about competitors.\nWorry about your customers.\nIf you serve them well,\nthe competition is irrelevant.\nStay in your lane.\nRun your race.` },
  { id: "e51", title: "The 'Discount' Reply", type: "Sales", category: "education", content: `Client: "Can you do it cheaper?"\nYou: "Yes, if we remove scope."\nNever lower price without lowering value.\nOtherwise you admit you were overcharging.\nDefend your value.` },
  { id: "e52", title: "The 'Urgency' Tactic", type: "Sales", category: "education", content: `Deadlines drive decisions.\n"I can start this week, or not until next month."\nGive them a reason to act now.\nTime is the enemy of deals.` },
  { id: "e53", title: "The 'One Channel' Rule", type: "Marketing", category: "education", content: `Don't try to be on TikTok, LinkedIn, Instagram, and YouTube.\nPick one.\nMaster it.\nBuild an audience.\nThen expand.\nDiluted focus gets diluted results.` },
  { id: "e54", title: "The 'Input' Audit", type: "Growth", category: "education", content: `Garbage in, garbage out.\nWhat are you reading?\nWho are you listening to?\nCurate your feed.\nUnfollow the noise.\nFollow the signal.\nProtect your brain.` },
  { id: "e55", title: "The '100 Calls' Challenge", type: "Sales", category: "education", content: `Want more clients?\nMake 100 calls.\nSend 100 DMs.\nIt's a numbers game.\nYou can't lose if you don't stop.\nVolume negates luck.` },
  { id: "e56", title: "The 'Value' Post", type: "Content", category: "education", content: `Don't just post "Look at me."\nPost "Here is how I can help you."\nTeach something.\nShare a tip.\nGive away your secrets.\nGenerosity builds authority.` },
  { id: "e57", title: "The 'Imposter' Flip", type: "Mindset", category: "education", content: `Feel like an imposter?\nGood.\nIt means you are pushing your limits.\nComfort is the danger zone.\nGrowth happens when you feel unqualified.\nLean into it.` },
  { id: "e58", title: "The 'Network' Net Worth", type: "Growth", category: "education", content: `Your network is your net worth.\nGo to events.\nShake hands.\nSend DMs.\nBuild relationships before you need them.\nOpportunities come from people.` },
  { id: "e59", title: "The 'Done' List", type: "Productivity", category: "education", content: `To-do lists are stressful.\nMake a 'Done' list.\nWrite down what you finished today.\nCelebrate progress.\nMomentum fuels motivation.` },
  { id: "e60", title: "The 'Sleep' ROI", type: "Health", category: "education", content: `Sleep is your best employee.\nIt fixes your brain.\nIt restores your energy.\nDon't trade sleep for work.\nYou will do bad work.\nAnd have to redo it.\nSleep is productive.` },
  { id: "e61", title: "The 'No' to Coffee", type: "Productivity", category: "education", content: `Stop "grabbing coffee" with everyone.\n"Can I pick your brain?"\nNo.\nSend me a specific question.\nProtect your time.\nIt is your most limited resource.` },
  { id: "e62", title: "The 'Batching' Hack", type: "Productivity", category: "education", content: `Don't do email all day.\nDo it once at 10am.\nOnce at 4pm.\nBatch your tasks.\nDeep work requires focus.\nSwitching costs you IQ points.` },
  { id: "e63", title: "The 'Outsource' Test", type: "Growth", category: "education", content: `If you can pay someone $20/hr to do it,\nand you charge $100/hr,\nyou are losing money by doing it.\nHire the help.\nBuy back your time.` },
  { id: "e64", title: "The 'Review' Ask", type: "Growth", category: "education", content: `Don't just hope for reviews.\nAutomate the ask.\nSend an email 3 days after launch.\n"How did we do?"\nMake it easy.\nGive them a link.\nReviews are currency.` },
  { id: "e65", title: "The 'Specific' Compliment", type: "Networking", category: "education", content: `When networking, don't say "Great work."\nSay "I loved how you handled X in project Y."\nSpecificity proves you paid attention.\nIt makes you memorable.\nBe specific.` },
  { id: "e66", title: "The 'Silence' Tactic", type: "Negotiation", category: "education", content: `State your price.\nThen shut up.\nDon't justify.\nDon't apologize.\nThe first person to speak loses.\nLet the silence do the heavy lifting.` },
  { id: "e67", title: "The 'Redo' Guarantee", type: "Sales", category: "education", content: `Remove the risk.\n"If you don't love it, I'll fix it."\nGuarantees increase conversion.\nAnd if you are good,\nyou rarely have to use them.` },
  { id: "e68", title: "The 'Pre-Mortem'", type: "Strategy", category: "education", content: `Before a project starts,\nask "How could this fail?"\nIdentify the risks.\nMitigate them early.\nDon't wait for the fire.\nPrevent the spark.` },
  { id: "e69", title: "The 'Thank You' Video", type: "Relationship", category: "education", content: `Send a personal video to new clients.\n"Hey, so excited to work with you."\nIt takes 30 seconds.\nIt builds massive trust.\nBe human.` },
  { id: "e70", title: "The 'Learning' Budget", type: "Growth", category: "education", content: `Spend 5% of your income on learning.\nBooks. Courses. Coaching.\nYou are the asset.\nInvest in the asset.\nThe ROI is infinite.` },
  { id: "e71", title: "The 'Ideal' Client", type: "Strategy", category: "education", content: `Write down the traits of your best client.\nNow write down the traits of your worst.\nMarket to the best.\nRepel the worst.\nMarketing is a filter.` },
  { id: "e72", title: "The 'Consistency' Compounding", type: "Mindset", category: "education", content: `1% better every day.\nIn a year, you are 37x better.\nDon't look for the home run.\nLook for the single.\nEvery day.\nConsistency wins.` },

  // --- LIFESTYLE (Original 9 + 10 Reach + 50 Batch 1 = 69) ---
  { id: "l1", title: "The Morning Routine", type: "Routine", category: "lifestyle", content: `I don’t wake up at 4 AM.\nI don’t take ice baths.\nI just wake up.\nDrink coffee.\nAnd look at my plan.\nThe plan I made last night.\nThat’s the secret.\nThe morning starts the night before.\nIf you wake up wondering what to do,\nyou’ve already lost the day.\nKeep it simple.` },
  { id: "l2", title: "Studio Tour", type: "Environment", category: "lifestyle", content: `This isn’t just an office.\nIt’s a focus machine.\nNo clutter.\nGood light.\nA door that closes.\nYou don’t need a fancy studio to start.\nBut you do need a dedicated space.\nWhen I sit in this chair,\nmy brain knows it’s time to work.\nEnvironment is everything.\nRespect your workspace.` },
  { id: "l3", title: "The 'No Meeting' Day", type: "Productivity", category: "lifestyle", content: `Tuesdays are for deep work.\nNo calls.\nNo emails.\nNo Slack.\nJust me and the work.\nIt’s the only way to get big things done.\nIf your calendar is Swiss cheese,\nyour focus will be too.\nBlock out the noise.\nDefend your time.\nCreate before you consume.` },
  { id: "l4", title: "Burnout Check", type: "Health", category: "lifestyle", content: `I hit a wall last week.\nI was tired.\nIrritable.\nAnd the work suffered.\nSo I stopped.\nI took a walk.\nI closed the laptop at 2 PM.\nAnd I didn’t apologize for it.\nRest is not a reward.\nIt’s a requirement.\nYou can’t pour from an empty cup.` },
  { id: "l5", title: "Weekly Review", type: "Systems", category: "lifestyle", content: `Every Friday at 4 PM.\nI look back.\nWhat went well?\nWhat broke?\nWhat did I learn?\nAnd then I plan next week.\nIt takes 20 minutes.\nBut it saves me 5 hours of stress.\nClose the loops.\nClear your head.\nEnter the weekend free.` },
  { id: "l6", title: "The Solo Founder Reality", type: "Mindset", category: "lifestyle", content: `Some days are lonely.\nYou don’t have a boss to tell you "good job."\nYou don’t have coworkers to vent to.\nIt’s just you.\nThat’s why community matters.\nFind your people.\nThe ones who get it.\nWho know that "freedom" is hard work.\nYou might be a solo founder.\nBut you shouldn’t be alone.` },
  { id: "l7", title: "The 'Why'", type: "Purpose", category: "lifestyle", content: `Why are you doing this?\nMoney? Freedom? Legacy?\nWrite it down.\nStick it on your wall.\nWhen it gets hard (and it will),\nLook at it.\nRemember why you started.` },
  { id: "l8", title: "The Morning Myth", type: "Routine", category: "lifestyle", content: `You don’t need a 5 AM routine.\nYou need a "Do The Work" routine.\nWaking up early doesn’t make you rich.\nWorking focused makes you rich.\nStop optimizing your alarm.\nOptimize your output.` },
  { id: "l9", title: "Laptop Lifestyle Lie", type: "Reality", category: "lifestyle", content: `Working from a beach sucks.\nSand in the keyboard.\nGlare on the screen.\nIt’s a lie sold by course creators.\nBuild a real office.\nDo real work.\nThen go to the beach.\nWithout the laptop.` },
  { id: "l10", title: "The Lonely Road", type: "Mindset", category: "lifestyle", content: `Entrepreneurship is lonely.\nYour friends don’t get it.\nYour family worries.\nThat’s why you need a tribe.\nFind other builders.\nPeople who speak your language.\nDon’t do this alone.` },
  { id: "l11", title: "Celebrate Wins", type: "Mindset", category: "lifestyle", content: `We are bad at this.\nWe hit a goal.\nAnd immediately set a new one.\nStop.\nTake a breath.\nBuy the nice dinner.\nPop the champagne.\nIf you don’t enjoy the wins,\nWhy are you playing the game?` },
  { id: "l12", title: "Health is Wealth", type: "Health", category: "lifestyle", content: `You can’t scale a business\nIf your body is breaking.\nSleep. Eat real food. Move.\nIt’s not a distraction.\nIt’s maintenance.\nYou are the machine.\nTake care of it.` },
  { id: "l13", title: "The 'No' Weekend", type: "Routine", category: "lifestyle", content: `Try this.\nNo work this weekend.\nDelete the apps.\nClose the laptop.\nThe world will not end.\nBut your brain will reset.\nMonday you will be a beast.\nDisconnect to reconnect.` },
  { id: "l14", title: "Imposter Syndrome", type: "Mindset", category: "lifestyle", content: `You feel like a fraud?\nGood.\nThat means you are growing.\nComfort is the enemy.\nIf you aren’t scared,\nYou aren’t aiming high enough.\nEmbrace the fear.\nDo it anyway.` },
  { id: "l15", title: "Your Environment", type: "Productivity", category: "lifestyle", content: `Look at your desk.\nIs it a mess?\nYour mind is a mess.\nClean your space.\nClear your head.\nRespect your craft.\nIt starts with the environment.` },
  { id: "l16", title: "My Tech Stack", type: "Tools", category: "lifestyle", content: `People ask what I use.\nNot much.\nA laptop.\nA notebook.\nAnd a phone.\nTools don’t do the work.\nYou do.\nKeep it simple.` },
  { id: "l17", title: "The Walk", type: "Health", category: "lifestyle", content: `Stuck on a problem?\nDon’t stare at the screen.\nGo for a walk.\nWithout your phone.\nThe answer is out there.\nNot in the pixels.\nMove your body.\nMove your mind.` },
  { id: "l18", title: "Coffee Talk", type: "Routine", category: "lifestyle", content: `My favorite part of the day?\nThe first sip of coffee.\nBefore the emails.\nBefore the chaos.\nJust quiet.\nProtect your peace.\nStart slow.` },
  { id: "l19", title: "The Uniform", type: "Lifestyle", category: "lifestyle", content: `I wear the same thing every day.\nBlack t-shirt.\nJeans.\nWhy?\nOne less decision.\nSave your brainpower for the work.\nSteve Jobs was right.` },
  { id: "l20", title: "Date Night", type: "Balance", category: "lifestyle", content: `Business is important.\nBut relationships are everything.\nDon’t lose your partner\nWhile building your empire.\nDate night is non-negotiable.\nPut the phone away.\nBe present.` },
  { id: "l21", title: "The Reading List", type: "Growth", category: "lifestyle", content: `I read 10 pages a day.\nThat’s 12 books a year.\nSmall habits.\nBig results.\nLeaders are readers.\nFeed your brain.` },
  { id: "l22", title: "Sunday Reset", type: "Routine", category: "lifestyle", content: `Sunday is for prep.\nGrocery shop.\nLaundry.\nPlan the week.\nWin Sunday.\nWin the week.` },
  { id: "l23", title: "The 'No' Phone Zone", type: "Health", category: "lifestyle", content: `No phone in the bedroom.\nBuy an alarm clock.\nSleep is sacred.\nDon’t let Instagram be the last thing you see.\nOr the first.\nReclaim your rest.` },
  { id: "l24", title: "Hydrate", type: "Health", category: "lifestyle", content: `Simple hack.\nDrink water.\nMost fatigue is just dehydration.\nDrink a glass right now.\nYou’re welcome.` },
  { id: "l25", title: "The Hobby", type: "Balance", category: "lifestyle", content: `Have a hobby that makes no money.\nPaint.\nRun.\nCook.\nYou need an outlet.\nNot everything is a hustle.\nBe a human.` },
  { id: "l26", title: "The Evening Wind Down", type: "Routine", category: "lifestyle", content: `Close the laptop at 6.\nNot 6:05.\n6:00.\nDraw a hard line.\nWork expands to fill the time.\nIf you don't stop,\nyou will burn out.\nRest is part of the job.` },
  { id: "l27", title: "The 'Gym' Meeting", type: "Health", category: "lifestyle", content: `The gym is a meeting.\nA meeting with myself.\nI don't cancel on clients.\nSo I don't cancel on me.\nHealth is the foundation.\nBuild it strong.` },
  { id: "l28", title: "Travel Light", type: "Travel", category: "lifestyle", content: `I travel with one bag.\nNo checked luggage.\nFreedom is mobility.\nThe less you carry,\nthe faster you move.\nIn life.\nAnd in airports.` },
  { id: "l29", title: "The 'Paper' Notebook", type: "Tools", category: "lifestyle", content: `I use a paper notebook.\nNo notifications.\nNo battery.\nJust ink and thought.\nSometimes the old way is the best way.\nSlow down to speed up.` },
  { id: "l30", title: "Cooking as Therapy", type: "Balance", category: "lifestyle", content: `I cook dinner every night.\nChopping vegetables is meditation.\nIt forces me to be present.\nAway from screens.\nFind your meditation.\nIt doesn't have to be yoga.` },
  { id: "l31", title: "The 'Unfollow' Spree", type: "Mental Health", category: "lifestyle", content: `I unfollowed 500 accounts today.\nIf it doesn't inspire me,\nor teach me,\nit goes.\nCurate your feed.\nProtect your mind.` },
  { id: "l32", title: "The 'Silence' Practice", type: "Mindset", category: "lifestyle", content: `I sit in silence for 10 minutes.\nNo phone.\nNo music.\nJust thinking.\nGreat ideas don't come in the noise.\nThey come in the quiet.\nMake space for them.` },
  { id: "l33", title: "The 'Weekend' Trip", type: "Balance", category: "lifestyle", content: `Get out of the city.\nGo to nature.\nReset your perspective.\nTrees don't care about your email.\nIt's good to be reminded of that.` },
  { id: "l34", title: "The 'Family' First", type: "Values", category: "lifestyle", content: `I missed a call for my kid's game.\nAnd I'd do it again.\nBusiness can wait.\nChildhood can't.\nKnow your priorities.\nLive them.` },
  { id: "l35", title: "The 'Gratitude' Journal", type: "Mindset", category: "lifestyle", content: `Write down 3 things.\nEvery morning.\nIt rewires your brain.\nTo look for the good.\nOptimism is a muscle.\nTrain it.` },
  { id: "l36", title: "The 'Cold' Shower", type: "Health", category: "lifestyle", content: `I hate cold showers.\nThat's why I do them.\nDo one hard thing.\nFirst thing in the morning.\nEverything else feels easy after that.` },
  { id: "l37", title: "The 'Music' Focus", type: "Productivity", category: "lifestyle", content: `Headphones on.\nSame playlist.\nDeep work mode.\nMusic is a trigger.\nTrain your brain to focus when the beat drops.` },
  { id: "l38", title: "The 'No' Alcohol", type: "Health", category: "lifestyle", content: `I stopped drinking on weeknights.\nMy sleep improved.\nMy focus sharpened.\nYou don't have to quit forever.\nBut try a break.\nSee what happens.` },
  { id: "l39", title: "The 'Learning' Walk", type: "Growth", category: "lifestyle", content: `Audiobook on.\nWalking shoes on.\nLearn while you move.\nDouble productivity.\nFeed your body and your mind.` },
  { id: "l40", title: "The 'Digital' Detox", type: "Health", category: "lifestyle", content: `One day a month.\nNo screens.\nRead.\nWrite.\nTalk to people.\nReconnect with reality.\nThe matrix can wait.` },
  { id: "l41", title: "The 'Plant' Life", type: "Environment", category: "lifestyle", content: `Get a plant.\nPut it on your desk.\nTake care of it.\nIt reminds you that growth takes time.\nAnd water.\nAnd light.` },
  { id: "l42", title: "The 'Pet' Break", type: "Balance", category: "lifestyle", content: `My dog forces me to stop.\nHe needs a walk.\nHe needs play.\nHe is the best productivity tool I have.\nBecause he forces me to rest.` },
  { id: "l43", title: "The 'Water' Bottle", type: "Health", category: "lifestyle", content: `Keep a big bottle on your desk.\nIf it's there,\nyou will drink it.\nHydration is energy.\nDon't be a wilted plant.` },
  { id: "l44", title: "The 'Stand' Desk", type: "Health", category: "lifestyle", content: `Sitting is the new smoking.\nStand up.\nMove around.\nEnergy flows when you are upright.\nThink on your feet.` },
  { id: "l45", title: "The 'Sun' Light", type: "Health", category: "lifestyle", content: `Get sun in your eyes.\nFirst thing.\nIt sets your circadian rhythm.\nBetter sleep at night.\nStarts with light in the morning.` },
  { id: "l46", title: "The 'Fast' Food", type: "Health", category: "lifestyle", content: `Meal prep.\nOr order healthy.\nDon't eat junk just because you are busy.\nFuel your body.\nLike a Ferrari.\nNot a garbage truck.` },
  { id: "l47", title: "The 'Nap' Power", type: "Productivity", category: "lifestyle", content: `20 minutes.\nThat's all you need.\nA power nap resets the brain.\nDon't push through the fog.\nClear it.` },
  { id: "l48", title: "The 'Friend' Call", type: "Connection", category: "lifestyle", content: `Call a friend.\nNot a text.\nA voice call.\nHear a human voice.\nWe are social animals.\nDon't isolate.` },
  { id: "l49", title: "The 'Art' Break", type: "Creativity", category: "lifestyle", content: `Go to a gallery.\nWatch a movie.\nRead fiction.\nCreativity needs input.\nNot just business books.\nFeed your soul.` },
  { id: "l50", title: "The 'Clean' Inbox", type: "Peace", category: "lifestyle", content: `Inbox Zero.\nIt's a feeling of peace.\nArchive.\nDelete.\nUnsubscribe.\nDon't let email own you.` },
  { id: "l51", title: "The 'Budget' Review", type: "Finance", category: "lifestyle", content: `Know your numbers.\nPersonal finance is freedom.\nTrack your spending.\nInvest the rest.\nMoney buys options.` },
  { id: "l52", title: "The 'Charity' Give", type: "Purpose", category: "lifestyle", content: `Give back.\nEven if it's small.\nIt reminds you of abundance.\nYou have enough.\nShare it.` },
  { id: "l53", title: "The 'Mentor' Chat", type: "Growth", category: "lifestyle", content: `Find someone ahead of you.\nAsk for advice.\nListen.\nWe stand on the shoulders of giants.` },
  { id: "l54", title: "The 'Journal' Dump", type: "Mindset", category: "lifestyle", content: `Brain full?\nWrite it down.\nGet it out of your head.\nOnto paper.\nClear mind.\nBetter decisions.` },
  { id: "l55", title: "The 'Vision' Board", type: "Goals", category: "lifestyle", content: `Visualize what you want.\nSee it daily.\nYour brain will work to make it true.\nDream big.` },
  { id: "l56", title: "The 'Say No' Practice", type: "Boundaries", category: "lifestyle", content: `Practice saying no.\nTo small things.\nSo you can say yes to big things.\nNo is a complete sentence.` },
  { id: "l57", title: "The 'Deep' Breath", type: "Mindset", category: "lifestyle", content: `Stressed?\nBreathe in for 4.\nHold for 4.\nOut for 4.\nReset your nervous system.\nYou are in control.` },
  { id: "l58", title: "The 'Smile' Hack", type: "Mindset", category: "lifestyle", content: `Force a smile.\nIt tricks your brain.\nYou feel happier.\nPhysiology drives psychology.` },
  { id: "l59", title: "The 'Posture' Check", type: "Health", category: "lifestyle", content: `Shoulders back.\nChin up.\nPower pose.\nYou feel more confident.\nBody language shapes who you are.` },
  { id: "l60", title: "The 'Kindness' Act", type: "Connection", category: "lifestyle", content: `Hold the door.\nBuy the coffee.\nBe kind.\nIt costs nothing.\nIt changes everything.` },
  { id: "l61", title: "The 'Learning' Curve", type: "Growth", category: "lifestyle", content: `Be a beginner.\nTry something new.\nSuck at it.\nIt keeps you humble.\nAnd keeps you growing.` },
  { id: "l62", title: "The 'Legacy' Thought", type: "Purpose", category: "lifestyle", content: `What will they say at your funeral?\nLive that life today.\nBe that person now.` },
  { id: "l63", title: "The 'Present' Moment", type: "Mindset", category: "lifestyle", content: `Be here now.\nNot in the past.\nNot in the future.\nRight here.\nThis is the only moment you have.` },
  { id: "l64", title: "The 'Forgiveness' Let Go", type: "Peace", category: "lifestyle", content: `Holding a grudge is drinking poison.\nLet it go.\nFor you.\nNot for them.` },
  { id: "l65", title: "The 'Adventure' Spirit", type: "Fun", category: "lifestyle", content: `Say yes to adventure.\nTake the trip.\nClimb the mountain.\nLife is for living.\nNot just working.` },
  { id: "l66", title: "The 'Silence' of Night", type: "Peace", category: "lifestyle", content: `Look at the stars.\nYou are small.\nYour problems are small.\nIt's liberating.` },
  { id: "l67", title: "The 'Self' Love", type: "Mindset", category: "lifestyle", content: `Be kind to yourself.\nYou are doing your best.\nGive yourself credit.\nYou are enough.` },
  { id: "l68", title: "The 'End' of Day", type: "Routine", category: "lifestyle", content: `The day is done.\nLet it go.\nSleep well.\nTomorrow is a new start.` },

  // --- SOCIAL PROOF (Original 6 + 10 Reach + 50 Batch 2 = 66) ---
  { id: "s1", title: "The 'Unemployable' Win", type: "Success Story", category: "social", content: `One of our members just quit their job.\nThey replaced their salary in 3 months.\nThey aren’t a genius.\nThey just followed the system.\nThey stopped guessing.\nAnd started executing.\nNow they wake up without an alarm.\nThat is the win.\nNot the money.\nThe autonomy.` },
  { id: "s2", title: "From $50 to $500", type: "Pricing Win", category: "social", content: `A designer in our community was charging $50 for logos.\nWe helped them repackage it.\nBrand Strategy.\nIdentity Design.\nAsset Library.\nSame skills.\nDifferent wrapper.\nThey just sold their first package for $5,000.\nValue is perception.\nChange the frame.\nChange the price.` },
  { id: "s3", title: "The Client Email", type: "Testimonial", category: "social", content: `“This is exactly what we needed.”\nThat’s the best email you can get.\nIt means you listened.\nIt means you solved the real problem.\nNot the surface problem.\nThe deep problem.\nWhen you do that,\nyou don’t have to sell.\nThe results sell for you.\nBe the solution.` },
  { id: "s4", title: "The Waitlist", type: "Scarcity", category: "social", content: `I’m booked out for 2 months.\nScarcity creates demand.\nIf you are always available,\nYou aren’t desirable.\nBuild a waitlist.\nMake them line up.` },
  { id: "s5", title: "The Screenshot Flex", type: "Results", category: "social", content: `(Show a client DM praising you)\nThis is better than any ad.\n“You saved my launch.”\nThat’s the goal.\nNot just “good design.”\nBusiness results.\nBe the person they brag about.` },
  { id: "s6", title: "The 'Before & After'", type: "Results", category: "social", content: `(Show ugly website -> beautiful website)\nThis is what $5,000 looks like.\nIt’s not an expense.\nIt’s an investment.\nBad design costs you customers.\nGood design pays for itself.\nWhich one can you afford?` },
  { id: "s7", title: "The Stripe Notification", type: "Results", category: "social", content: `(Show payment received)\nThis isn’t luck.\nThis is a system.\nI didn’t chase this client.\nThey applied to work with me.\nStop hunting.\nStart attracting.` },
  { id: "s8", title: "The Client Win", type: "Results", category: "social", content: `My client just hit $10k/month.\nI built their funnel.\nTheir win is my win.\nI don’t just sell services.\nI sell growth.\nWho’s next?` },
  { id: "s9", title: "The DM Slide", type: "Inbound", category: "social", content: `“How do I work with you?”\nI get this DM every day.\nBecause I show up.\nI give value.\nI prove my worth.\nIf your DMs are empty,\nYour content is empty.\nFix the input.` },
  { id: "s10", title: "The Authority Hack", type: "Authority", category: "social", content: `I was featured in (Publication/Podcast).\nWhy?\nBecause I have a point of view.\nI don’t just copy trends.\nI create them.\nBe opinionated.\nBe bold.\nBe the authority.` },
  { id: "s11", title: "The 'No' Email", type: "Standards", category: "social", content: `(Show email turning down a client)\nI just turned down $3,000.\nWhy?\nBad fit.\nProtect your energy.\nNot all money is good money.\nStandards are expensive.\nBut worth it.` },
  { id: "s12", title: "The Community", type: "Social", category: "social", content: `Look at this room.\n(Show Zariel & Co event/meetup)\nThese are my people.\nBuilders. Dreamers. Doers.\nYou become the average of the 5 people you spend time with.\nLevel up your circle.` },
  { id: "s13", title: "The 5-Star Review", type: "Testimonial", category: "social", content: `“Best investment I ever made.”\nThat’s the standard.\nAnything less is a failure.\nDon’t aim for “satisfied.”\nAim for “raving fan.”\nOverdeliver.` },
  { id: "s14", title: "The Referral", type: "Results", category: "social", content: `“My friend told me to call you.”\nThat is the best lead source.\nReferrals close at 80%.\nAds close at 2%.\nBuild a reputation.\nNot just a funnel.` },
  { id: "s15", title: "The Sold Out Launch", type: "Scarcity", category: "social", content: `We opened 10 spots.\nGone in 10 minutes.\nWhy?\nBecause we built anticipation.\nDon’t just launch.\nTease.\nHype.\nThen open.` },
  { id: "s16", title: "The 'Thank You' Card", type: "Relationship", category: "social", content: `(Show card from client)\n“Thank you for changing my business.”\nThis is why I do it.\nImpact.\nNot just income.` },
  { id: "s17", title: "The Upsell", type: "Growth", category: "social", content: `Client came in for a logo.\nLeft with a full rebrand.\nWhy?\nBecause I showed them the gap.\nDon’t just take the order.\nDiagnose the problem.` },
  { id: "s18", title: "The Retention Flex", type: "Loyalty", category: "social", content: `I’ve had this client for 3 years.\nIn this industry,\nthat’s a lifetime.\nRetention is the new acquisition.\nKeep them happy.\nKeep them paying.` },
  { id: "s19", title: "The 'Overbooked' Post", type: "Scarcity", category: "social", content: `I can’t take any more clients this month.\nIf you want to work with me,\nGet on the list for next month.\nDemand exceeds supply.\nThat’s a good problem.` },
  { id: "s20", title: "The Case Study", type: "Proof", category: "social", content: `We took Client X from zero to hero.\nHere is the exact roadmap.\nStep 1.\nStep 2.\nStep 3.\nResults don’t lie.` },
  { id: "s21", title: "The Media Feature", type: "Authority", category: "social", content: `Forbes just mentioned us.\nIt’s cool.\nBut the work matters more.\nFame is a vanity metric.\nImpact is the real metric.` },
  { id: "s22", title: "The Team Win", type: "Culture", category: "social", content: `My team crushed it this week.\nI didn’t do this alone.\nBuild a team.\nGo further.` },
  { id: "s23", title: "The 'Full Circle' Moment", type: "Story", category: "social", content: `3 years ago I was broke.\nToday I’m teaching you.\nLife changes fast.\nIf you do the work.\nKeep going.` },
  { id: "s24", title: "The 'Return' Client", type: "Loyalty", category: "social", content: `They left.\nThey tried someone cheaper.\nThey came back.\n"It wasn't the same."\nQuality is remembered long after price is forgotten.\nBe the one they come back to.` },
  { id: "s25", title: "The 'Comment' Section", type: "Community", category: "social", content: `Look at the comments.\nReal people.\nReal conversations.\nWe aren't just a brand.\nWe are a movement.\nJoin the conversation.` },
  { id: "s26", title: "The 'Student' Win", type: "Results", category: "social", content: `She followed the module.\nShe landed the client.\nNo magic.\nJust method.\nIf she can do it,\nyou can do it.` },
  { id: "s27", title: "The 'Refund' Rate", type: "Quality", category: "social", content: `Our refund rate is 0%.\nBecause we deliver.\nWe don't promise easy.\nWe promise worth it.\nAnd we keep our promises.` },
  { id: "s28", title: "The 'Behind the Scenes'", type: "Transparency", category: "social", content: `Here is the mess.\nThe whiteboard.\nThe coffee cups.\nSuccess isn't clean.\nIt's messy.\nBut it's real.\nWelcome to the grind.` },
  { id: "s29", title: "The 'DM' Conversation", type: "Connection", category: "social", content: `I answer every DM.\nPersonally.\nBecause you matter.\nI'm not a guru on a mountain.\nI'm a builder in the trenches.\nLet's talk.` },
  { id: "s30", title: "The 'Event' Photo", type: "Community", category: "social", content: `Last night was magic.\nConnecting offline.\nReal handshakes.\nReal energy.\nDigital is good.\nPhysical is better.` },
  { id: "s31", title: "The 'Gift' Unboxing", type: "Experience", category: "social", content: `We sent this to our top clients.\nBecause we appreciate them.\nBusiness is personal.\nSurprise and delight.` },
  { id: "s32", title: "The 'Milestone' Celebration", type: "Growth", category: "social", content: `We just hit 10k followers.\nThank you.\nWe are just getting started.\nThe mission is bigger than the metric.` },
  { id: "s33", title: "The 'Mistake' Story", type: "Vulnerability", category: "social", content: `I messed up.\nHere is what happened.\nHere is how I fixed it.\nLeaders own their mistakes.\nAnd learn from them.` },
  { id: "s34", title: "The 'Partner' Shoutout", type: "Collaboration", category: "social", content: `Shoutout to [Partner].\nThey are crushing it.\nCollaboration over competition.\nA rising tide lifts all boats.` },
  { id: "s35", title: "The 'Book' Recommendation", type: "Value", category: "social", content: `Read this book.\nIt changed my life.\nI'm not selling it.\nI'm just sharing it.\nKnowledge is for sharing.` },
  { id: "s36", title: "The 'Tool' Share", type: "Value", category: "social", content: `This tool saved me 10 hours.\nHere is it.\nSteal my workflow.\nI want you to win.` },
  { id: "s37", title: "The 'Question' Answer", type: "Value", category: "social", content: `You asked.\nI answered.\nHere is the breakdown.\nKeep the questions coming.\nI serve you.` },
  { id: "s38", title: "The 'Poll' Results", type: "Community", category: "social", content: `You voted.\nWe listened.\nHere is the new feature.\nBuilt by you.\nFor you.` },
  { id: "s39", title: "The 'Speaker' Gig", type: "Authority", category: "social", content: `Speaking at [Event].\nSharing the Zariel method.\nCan't wait to meet you.\nLet's connect.` },
  { id: "s40", title: "The 'Award' Win", type: "Authority", category: "social", content: `We won [Award].\nIt's an honor.\nBut the real award is your success.\nThank you for trusting us.` },
  { id: "s41", title: "The 'Team' Lunch", type: "Culture", category: "social", content: `Team lunch.\nCelebrating a big week.\nGreat work requires great fuel.\nAnd great company.` },
  { id: "s42", title: "The 'Office' Upgrade", type: "Growth", category: "social", content: `New chairs.\nNew desks.\nInvesting in the team.\nComfort creates productivity.` },
  { id: "s43", title: "The 'Client' Gift", type: "Relationship", category: "social", content: `Client sent us cookies.\nBest clients in the world.\nWe love you too.` },
  { id: "s44", title: "The 'Launch' Day", type: "Excitement", category: "social", content: `It's live.\nThe energy is insane.\nThank you for the support.\nLet's go.` },
  { id: "s45", title: "The 'Beta' Feedback", type: "Product", category: "social", content: `Beta testers are loving it.\n"Game changer."\n"Finally."\nGet ready.` },
  { id: "s46", title: "The 'Roadmap' Reveal", type: "Vision", category: "social", content: `Here is where we are going.\nQ1. Q2. Q3.\nBuild with us.\nThe future is bright.` },
  { id: "s47", title: "The 'Values' Post", type: "Brand", category: "social", content: `We believe in quality.\nOver quantity.\nWe believe in people.\nOver profit.\nThis is who we are.` },
  { id: "s48", title: "The 'Origin' Story", type: "Brand", category: "social", content: `Started in a garage.\nNow we are here.\nNever forget where you came from.\nHumble beginnings.` },
  { id: "s49", title: "The 'Mentor' Thanks", type: "Gratitude", category: "social", content: `Thank you to my mentor.\nFor showing the way.\nPass it on.` },
  { id: "s50", title: "The 'Year' Recap", type: "Growth", category: "social", content: `What a year.\nHighs and lows.\nWe grew.\nWe learned.\nHere is to next year.` },
  { id: "s51", title: "The 'Welcome' Post", type: "Community", category: "social", content: `Welcome to the new members.\nSo glad you are here.\nYou are in the right place.\nLet's build.` },
  { id: "s52", title: "The 'Hiring' Announcement", type: "Growth", category: "social", content: `We are growing.\nJoin the mission.\nWe need builders.\nApply now.` },
  { id: "s53", title: "The 'Press' Clip", type: "Authority", category: "social", content: `Seen in [Outlet].\nSpreading the message.\nGlobal reach.` },
  { id: "s54", title: "The 'Viral' Moment", type: "Reach", category: "social", content: `1 million views.\nCrazy.\nBut the message is what matters.\nThank you for listening.` },
  { id: "s55", title: "The 'Fan' Art", type: "Community", category: "social", content: `Look what a member made.\nSo cool.\nWe have the best community.\nCreativity everywhere.` },
  { id: "s56", title: "The 'Meetup' Selfie", type: "Community", category: "social", content: `Ran into a member at coffee.\nSmall world.\nBig vision.\nAlways happy to say hi.` },
  { id: "s57", title: "The 'Podcast' Guest", type: "Authority", category: "social", content: `Just recorded a podcast.\nDropped some alpha.\nListen to it.\nLink in bio.` },
  { id: "s58", title: "The 'Live' Clip", type: "Value", category: "social", content: `From the live stream.\nGolden nugget.\nWatch this.\nApply it.` },
  { id: "s59", title: "The 'Reply' Video", type: "Engagement", category: "social", content: `Replying to @user.\nGreat question.\nHere is the answer.\nKeep them coming.` },
  { id: "s60", title: "The 'Stitch' Video", type: "Engagement", category: "social", content: `Stitching this.\nThey are right.\nAnd here is why.\nAdd your perspective.` },
  { id: "s61", title: "The 'Duet' Video", type: "Engagement", category: "social", content: `Reacting to this.\nSo true.\nListen to this.` },
  { id: "s62", title: "The 'Trend' Hop", type: "Fun", category: "social", content: `Had to do it.\nOffice humor.\nWe have fun too.` },
  { id: "s63", title: "The 'Fail' Blooper", type: "Authenticity", category: "social", content: `It took 10 takes.\nHere are the fails.\nNobody is perfect.\nLaugh at yourself.` },
  { id: "s64", title: "The 'Reminder' Post", type: "Value", category: "social", content: `Just a reminder.\nYou are doing great.\nKeep going.\nWe believe in you.` },
  { id: "s65", title: "The 'Challenge' Winner", type: "Community", category: "social", content: `Congrats to the winner.\nYou crushed it.\nWell deserved.\nNext challenge coming soon.` },
  { id: "s66", title: "The 'Thank You' 10k", type: "Milestone", category: "social", content: `10,000 of you.\nWow.\nWe are a family.\nThank you for being here.` },

  // --- OFFERS (Original 3 + 10 Reach + 50 Batch 2 = 63) ---
  { id: "o1", title: "The Invitation", type: "Membership", category: "offer", content: `You have the skills.\nYou have the drive.\nYou just need the roadmap.\nZariel & Co is the bridge.\nFrom freelancer to founder.\nWe have the templates.\nThe contracts.\nThe community.\nEverything you need to scale.\nStop building alone.\nJoin us.` },
  { id: "o2", title: "The Studio", type: "Space", category: "offer", content: `This isn’t a coworking space.\nIt’s a headquarters.\nFor serious builders.\nProfessional studio.\nMeeting rooms.\nA network of experts in the hall.\nGet out of your living room.\nStep into your business.\nBook a tour.\nLevel up your environment.` },
  { id: "o3", title: "The Template", type: "Lead Magnet", category: "offer", content: `Stop writing proposals from scratch.\nSteal mine.\nThe exact template that won me $50k in deals.\nLink in bio.\nDownload it.\nClose the deal.` },
  { id: "o4", title: "The Strategy Call", type: "Sales", category: "offer", content: `You are stuck.\nI can tell.\nLet’s spend 30 minutes.\nWe’ll map out your next 90 days.\nNo fluff.\nJust action.\nBook the call.\nLink in bio.` },
  { id: "o5", title: "The Membership", type: "Sales", category: "offer", content: `Lonely at the top?\nJoin Zariel & Co.\nThe network for founders.\nWeekly calls.\nExclusive resources.\nReal connection.\nApply today.` },
  { id: "o6", title: "The Workshop", type: "Event", category: "offer", content: `Next Tuesday.\nLive workshop.\n“How to price your services.”\nI’m revealing my entire pricing model.\nDon’t miss it.\nRegister now.\nLink in bio.` },
  { id: "o7", title: "The Lead Magnet", type: "Lead Magnet", category: "offer", content: `Want my client acquisition checklist?\nThe step-by-step guide.\nComment “LEADS”.\nI’ll DM it to you.\nNo gatekeeping.\nJust value.` },
  { id: "o8", title: "The Challenge", type: "Event", category: "offer", content: `7 Days.\n7 Posts.\nThe “Visibility Challenge.”\nJoin us.\nWe start Monday.\nGet seen.\nGet paid.\nLink in bio.` },
  { id: "o9", title: "The Tool", type: "Lead Magnet", category: "offer", content: `I built a calculator.\n“What should your hourly rate be?”\nPlug in your expenses.\nIt tells you your rate.\nStop guessing.\nGet the tool.\nLink in bio.` },
  { id: "o10", title: "The VIP Day", type: "High Ticket", category: "offer", content: `One day.\nMe and you.\nWe build your entire strategy.\nDone in a day.\nNo endless emails.\nJust results.\nOnly 2 spots left.\nDM me “VIP”.` },
  { id: "o11", title: "The Newsletter", type: "Nurture", category: "offer", content: `Social media is rented land.\nEmail is owned land.\nJoin my newsletter.\nDeep dives every Friday.\nStuff I can’t say here.\nLink in bio.` },
  { id: "o12", title: "The Flash Sale", type: "Sales", category: "offer", content: `24 hours only.\n50% off my course.\nIf you were waiting,\nNow is the time.\nLink in bio.\nDon’t miss it.` },
  { id: "o13", title: "The Bundle", type: "Sales", category: "offer", content: `Get everything.\nTemplates. Course. Community.\nAll in one bundle.\nSave $500.\nThis week only.\nLevel up fast.` },
  { id: "o14", title: "The Price Increase", type: "Urgency", category: "offer", content: `Prices go up on Friday.\nLock in the current rate now.\nSame value.\nLower price.\nIf you act today.\nLink in bio.` },
  { id: "o15", title: "The Q&A", type: "Engagement", category: "offer", content: `I’m answering questions live.\nRight now.\nJoin the stream.\nAsk me anything.\nLet’s solve your problems.` },
  { id: "o16", title: "The Replay", type: "Nurture", category: "offer", content: `Missed the workshop?\nI posted the replay.\nIt’s up for 48 hours.\nWatch it before it’s gone.\nLink in bio.` },
  { id: "o17", title: "The Beta Test", type: "Launch", category: "offer", content: `I’m building something new.\nI need 5 beta testers.\nYou get it for free.\nIn exchange for feedback.\nDM me “BETA”.` },
  { id: "o18", title: "The Hiring Post", type: "Growth", category: "offer", content: `We are hiring.\nLooking for a killer editor.\nIf you have skills,\nDM me your portfolio.\nJoin the team.` },
  { id: "o19", title: "The Partnership", type: "Growth", category: "offer", content: `We partnered with [Brand].\nBig things coming.\nStay tuned.\nYou’re going to love this.` },
  { id: "o20", title: "The Giveaway", type: "Growth", category: "offer", content: `Giving away a free audit.\nTag 3 friends.\nFollow me.\nWinner announced Friday.\nGood luck.` },
  { id: "o21", title: "The Last Call", type: "Urgency", category: "offer", content: `Doors close in 1 hour.\nThis is it.\nAre you in or out?\nDon’t regret this.\nLink in bio.` },
  { id: "o22", title: "The 'Audit' Offer", type: "Lead Magnet", category: "offer", content: `I will audit your website.\nFor free.\nLive on stream.\nWant in?\nDrop your link below.\nLet's fix your conversion.` },
  { id: "o23", title: "The 'Early Bird'", type: "Sales", category: "offer", content: `Early bird pricing ends soon.\nSave 20%.\nGet the bonuses.\nBe smart.\nJoin early.` },
  { id: "o24", title: "The 'Scholarship'", type: "Community", category: "offer", content: `We are giving away one membership.\nTo someone who needs it.\nTell us your story.\nWe want to help.` },
  { id: "o25", title: "The 'Upgrade'", type: "Sales", category: "offer", content: `Already a member?\nUpgrade to VIP.\nGet the calls.\nGet the access.\nGo faster.` },
  { id: "o26", title: "The 'Referral' Bonus", type: "Growth", category: "offer", content: `Refer a friend.\nGet $100.\nWin-win.\nShare the love.` },
  { id: "o27", title: "The 'Gift' Card", type: "Sales", category: "offer", content: `Give the gift of growth.\nGift cards available.\nFor the entrepreneur in your life.\nBest gift ever.` },
  { id: "o28", title: "The 'Merch' Drop", type: "Brand", category: "offer", content: `New hoodies dropped.\nLimited run.\nRep the brand.\nLook good.\nLink in bio.` },
  { id: "o29", title: "The 'Book' Launch", type: "Product", category: "offer", content: `I wrote a book.\nIt's everything I know.\nFor $20.\nCheapest mentorship you can buy.\nGet your copy.` },
  { id: "o30", title: "The 'Course' Pre-Order", type: "Launch", category: "offer", content: `Pre-order the course.\nGet 50% off.\nIt drops next month.\nLock in the deal.` },
  { id: "o31", title: "The 'Consulting' Slot", type: "High Ticket", category: "offer", content: `One spot opened up.\nFor 1:1 consulting.\nIf you want to scale,\nThis is your chance.\nDM me.` },
  { id: "o32", title: "The 'Retreat' Invite", type: "Event", category: "offer", content: `Come to Bali.\nWork on your business.\nNot in it.\nNetworking.\nStrategy.\nSun.\nApply now.` },
  { id: "o33", title: "The 'Mastermind'", type: "High Ticket", category: "offer", content: `Small group.\nHigh level.\nWeekly accountability.\nIf you are doing $10k+,\nThis is for you.\nLevel up.` },
  { id: "o34", title: "The 'Template' Pack", type: "Product", category: "offer", content: `10 templates.\nContracts. Invoices. Proposals.\nSave 100 hours.\nFor $47.\nNo brainer.` },
  { id: "o35", title: "The 'Checklist'", type: "Lead Magnet", category: "offer", content: `Don't miss a step.\nGet the launch checklist.\nFree download.\nLink in bio.` },
  { id: "o36", title: "The 'Swipe' File", type: "Lead Magnet", category: "offer", content: `My best emails.\nSwiped for you.\nCopy. Paste. Send.\nGet the file.` },
  { id: "o37", title: "The 'Webinar'", type: "Event", category: "offer", content: `Free training.\nNo pitch fest.\nJust value.\nBring a notebook.\nYou will need it.` },
  { id: "o38", title: "The 'Bootcamp'", type: "Event", category: "offer", content: `4 weeks.\nIntensive.\nWe build your funnel together.\nDone with you.\nJoin the bootcamp.` },
  { id: "o39", title: "The 'Certification'", type: "Education", category: "offer", content: `Get certified.\nBecome an expert.\nCharge more.\nEnroll today.` },
  { id: "o40", title: "The 'Software' Deal", type: "Affiliate", category: "offer", content: `I got you a deal.\n3 months free.\nOn my favorite tool.\nUse code ZARIEL.\nEnjoy.` },
  { id: "o41", title: "The 'Archive' Access", type: "Product", category: "offer", content: `Unlock the vault.\nAll past workshops.\nOne price.\nBinge watch your growth.` },
  { id: "o42", title: "The 'Community' Open", type: "Membership", category: "offer", content: `Doors are open.\nFor 48 hours.\nJoin the tribe.\nDon't wait another year.` },
  { id: "o43", title: "The 'Founder' Call", type: "Sales", category: "offer", content: `Talk to me.\n15 minutes.\nLet's see if we can help.\nNo pressure.\nJust clarity.` },
  { id: "o44", title: "The 'Sponsorship'", type: "Growth", category: "offer", content: `Want to sponsor the newsletter?\nGet in front of 10k founders.\nBook a slot.` },
  { id: "o45", title: "The 'License'", type: "Product", category: "offer", content: `Use our IP.\nIn your business.\nLicense our content.\nSave years of work.` },
  { id: "o46", title: "The 'Done For You'", type: "Service", category: "offer", content: `Don't want to do it?\nWe will do it for you.\nSit back.\nGet results.\nInquire within.` },
  { id: "o47", title: "The 'Audit' Paid", type: "Service", category: "offer", content: `Deep dive audit.\nI tear apart your funnel.\nAnd tell you how to fix it.\nHigh ROI.\nBook it.` },
  { id: "o48", title: "The 'Setup' Fee", type: "Service", category: "offer", content: `Waiving setup fees.\nThis week only.\nSave $500.\nStart now.` },
  { id: "o49", title: "The 'Trial'", type: "Sales", category: "offer", content: `Try it for $1.\n7 days.\nSee the value.\nThen decide.\nNo risk.` },
  { id: "o50", title: "The 'Guarantee'", type: "Sales", category: "offer", content: `Double your investment.\nOr I pay you back.\nThat is how confident I am.\nYou have nothing to lose.` },
  { id: "o51", title: "The 'Bonus' Stack", type: "Sales", category: "offer", content: `Buy the course.\nGet the coaching free.\nAnd the templates.\nAnd the community.\nOver $2k in bonuses.` },
  { id: "o52", title: "The 'Secret' Offer", type: "Mystery", category: "offer", content: `DM me "SECRET".\nI have something for you.\nOnly for the first 10.\nShh.` },
  { id: "o53", title: "The 'Birthday' Sale", type: "Sales", category: "offer", content: `It's my birthday.\nYou get the gifts.\n30% off everything.\nCelebrate with me.` },
  { id: "o54", title: "The 'Black Friday'", type: "Sales", category: "offer", content: `Biggest sale of the year.\nDon't miss this.\nStock up.\nLevel up.` },
  { id: "o55", title: "The 'New Year'", type: "Sales", category: "offer", content: `New Year.\nNew Business.\nStart right.\nJoin the challenge.` },
  { id: "o56", title: "The 'Spring' Clean", type: "Sales", category: "offer", content: `Clean up your systems.\nSpring cleaning sale.\nGet organized.` },
  { id: "o57", title: "The 'Summer' School", type: "Education", category: "offer", content: `Learn while they burn.\nSummer school is in session.\nGet ahead.` },
  { id: "o58", title: "The 'Fall' Focus", type: "Productivity", category: "offer", content: `Back to business.\nQ4 push.\nLet's finish strong.` },
  { id: "o59", title: "The 'Holiday' Bundle", type: "Sales", category: "offer", content: `The perfect gift.\nFor yourself.\nInvest in your future.` },
  { id: "o60", title: "The 'Lifetime' Deal", type: "Sales", category: "offer", content: `Pay once.\nAccess forever.\nNever pay again.\nLimited spots.` },
  { id: "o61", title: "The 'Closing' Soon", type: "Urgency", category: "offer", content: `Last chance.\nGoing.\nGoing.\nGone.` },
  { id: "o62", title: "The 'Waitlist' Open", type: "Launch", category: "offer", content: `Waitlist gets first dibs.\nCheck your email.\nIt's go time.` },
  { id: "o63", title: "The 'Sold Out'", type: "Social Proof", category: "offer", content: `We are sold out.\nJoin the waitlist for next time.\nDon't be late.` },

  // --- VIRAL VALUE (Original 25 + 10 Reach + 50 Batch 3 = 85) ---
  { id: "v1", title: "The 'Anchoring' Hack", type: "Psychology", category: "viral", content: `Never tell a client your price first.\nTell them a higher number first.\nIt’s called “Anchoring.”\nIf I say a project costs $10,000,\nand then I offer it to you for $5,000,\nit feels like a deal.\nBut if I just say $5,000,\nit feels expensive.\nThe first number sets the context.\nControl the anchor.\nControl the negotiation.` },
  { id: "v2", title: "The 'Decoy Effect'", type: "Pricing", category: "viral", content: `Stop sending proposals with one option.\nSend three.\nOption A: The “Basic” (Too cheap).\nOption B: The “Pro” (What you want them to buy).\nOption C: The “VIP” (Way too expensive).\nOption C exists only to make Option B look reasonable.\nIt’s called the Decoy Effect.\nDon’t ask “Do you want to hire me?”\nAsk “Which level do you want?”\nShift the choice.` },
  { id: "v3", title: "The 'Zeigarnik Effect'", type: "Productivity", category: "viral", content: `Can’t stop procrastinating?\nJust start for 2 minutes.\nThere is a psychological rule called the Zeigarnik Effect.\nOur brains hate unfinished tasks.\nOnce you start,\nyou are brain will nag you to finish.\nThe hardest part isn’t the work.\nIt’s the start.\nTrick your brain.\nOpen the doc.\nWrite one sentence.\nAnd watch what happens.` },
  { id: "v4", title: "AI Tool: Fireflies.ai", type: "Automation", category: "viral", content: `Stop taking notes in meetings.\nIt’s 2026.\nIf you are typing, you aren’t listening.\nUse Fireflies.ai.\nIt joins your Zoom calls.\nRecords everything.\nAnd sends you a summary with action items.\nWhile you focus on the client.\nBe present.\nLet the AI be the secretary.` },
  { id: "v5", title: "AI Tool: Perplexity", type: "Research", category: "viral", content: `Google is for finding websites.\nPerplexity is for finding answers.\nStop clicking ten blue links.\nAsk Perplexity:\n“Find me 5 case studies of SaaS pricing pages that convert over 2%.”\nIt reads the internet for you.\nAnd gives you the summary.\nResearch used to take hours.\nNow it takes seconds.\nSpeed is your advantage.` },
  { id: "v6", title: "The 'Loss Aversion' Close", type: "Sales", category: "viral", content: `People are more afraid of losing $100\nthan they are happy about gaining $100.\nUse this in your sales calls.\nDon’t just say “This will make you money.”\nSay “Every month you wait is costing you $5,000.”\nHighlight the loss of inaction.\nPain moves people faster than pleasure.\nShow them the cost of doing nothing.` },
  { id: "v7", title: "The 'Mere Exposure' Effect", type: "Marketing", category: "viral", content: `Why do you trust brands you see everywhere?\nIt’s the Mere Exposure Effect.\nFamiliarity breeds trust.\nYou don’t need to be the best.\nYou just need to be the most visible.\nPost every day.\nComment on their posts.\nShow up in their feed.\nBy the time you pitch,\nthey already know you.\nVisibility is validity.` },
  { id: "v8", title: "The 'Ikea Effect'", type: "Client Management", category: "viral", content: `Clients love what they help build.\nIt’s called the Ikea Effect.\nDon’t just reveal the final logo.\nInvolve them in the mood board.\nAsk for feedback on the sketch.\nWhen they contribute,\nthey value the result more.\nAnd they are less likely to reject it.\nCo-creation builds ownership.` },
  { id: "v9", title: "AI Tool: Opus Clip", type: "Content", category: "viral", content: `You have a 30-minute Zoom call.\nThat’s not just a call.\nThat’s 10 TikToks.\nUpload the recording to Opus Clip.\nIt finds the viral moments.\nAdds captions.\nAnd formats it for vertical.\nOne meeting.\nOne week of content.\nWork once.\nPost ten times.` },
  { id: "v10", title: "The 'Peak-End' Rule", type: "Experience", category: "viral", content: `Clients only remember two things:\nThe most intense moment.\nAnd the end.\nIt’s the Peak-End Rule.\nYou can be average in the middle.\nBut you must nail the delivery.\nSend a physical gift.\nRecord a personal thank-you video.\nEnd on a high note.\nThat’s what gets you the referral.\nFinish strong.` },
  { id: "v11", title: "The 'Rule of 100'", type: "Mindset", category: "viral", content: `Do it 100 times.\n100 posts.\n100 cold calls.\n100 emails.\nIf you suck after 100,\nThen you can quit.\nBut you won’t.\nVolume negates luck.` },
  { id: "v12", title: "Parkinson’s Law", type: "Productivity", category: "viral", content: `Work expands to fill the time available.\nGive yourself 4 hours?\nIt takes 4 hours.\nGive yourself 1 hour?\nIt takes 1 hour.\nSet impossible deadlines.\nWatch how fast you move.` },
  { id: "v13", title: "The 'Spotlight Effect'", type: "Psychology", category: "viral", content: `You think everyone is watching you.\nThey aren’t.\nThey are watching themselves.\nPost the video.\nMake the mistake.\nNobody cares.\nAnd that is freedom.` },
  { id: "v14", title: "Opportunity Cost", type: "Economics", category: "viral", content: `Netflix costs $15 a month.\nWrong.\nIt costs you 20 hours of your life.\nThat’s $1,000 in potential work.\nNetflix is the most expensive subscription you have.\nCancel it.` },
  { id: "v15", title: "The '2-Minute Rule'", type: "Productivity", category: "viral", content: `If it takes less than 2 minutes,\nDo it now.\nEmail. Text. File.\nDon’t write it down.\nJust do it.\nClear the mental RAM.\nSpeed is a habit.` },
  { id: "v16", title: "Sunk Cost Fallacy", type: "Psychology", category: "viral", content: `“I’ve already spent 3 years on this.”\nSo what?\nDon’t spend 3 years and 1 day.\nIf it’s not working, kill it.\nYour past investment doesn’t justify future waste.\nPivot.` },
  { id: "v17", title: "Pareto Principle", type: "Strategy", category: "viral", content: `80% of results come from 20% of effort.\nFind the 20%.\nIgnore the rest.\nMost work is fake work.\nBusy is not productive.\nEffective is productive.` },
  { id: "v18", title: "The 'Gatekeeper' Hack", type: "Sales", category: "viral", content: `Can’t reach the CEO?\nDon’t email the CEO.\nEmail the CEO’s assistant.\nTreat them like gold.\nThey hold the keys.\nWin the gatekeeper.\nWin the meeting.` },
  { id: "v19", title: "Inversion Thinking", type: "Strategy", category: "viral", content: `How do I guarantee failure?\nProcrastinate.\nComplain.\nGive up.\nOkay.\nNow don’t do those things.\nSuccess is often just avoiding stupidity.` },
  { id: "v20", title: "The 'Hell Yeah' Rule", type: "Decision", category: "viral", content: `If it’s not a “Hell Yeah!”\nIt’s a no.\nDon’t say “maybe.”\nMaybe kills businesses.\nBe binary.\nAll in.\nOr all out.` },
  { id: "v21", title: "Reciprocity", type: "Psychology", category: "viral", content: `Give before you ask.\nSend a free audit.\nSend a free idea.\nHumans are wired to return favors.\nIt’s called Reciprocity.\nBe the first to give.\nAnd you will receive.` },
  { id: "v22", title: "Social Proof", type: "Psychology", category: "viral", content: `Nobody wants to be first.\nEveryone wants to be next.\nShow who else is buying.\nShow the line out the door.\nWe follow the herd.\nCreate the herd.` },
  { id: "v23", title: "Scarcity", type: "Psychology", category: "viral", content: `We want what we can’t have.\n“Only 3 spots left.”\n“Offer ends tonight.”\nScarcity triggers action.\nUse it ethically.\nBut use it.` },
  { id: "v24", title: "Authority Bias", type: "Psychology", category: "viral", content: `We trust experts.\nWear the suit.\nShow the data.\nSpeak with conviction.\nIf you look like the expert,\nPeople will treat you like one.` },
  { id: "v25", title: "Liking Bias", type: "Psychology", category: "viral", content: `We buy from people we like.\nBe human.\nShow your flaws.\nMake them laugh.\nIf they like you,\nThey will buy from you.` },
  { id: "v26", title: "The 'Ben Franklin' Effect", type: "Psychology", category: "viral", content: `Want someone to like you?\nAsk them for a favor.\nIt sounds crazy.\nBut when they help you,\ntheir brain justifies it by thinking "I must like this person."\nDon't just give.\nAsk.\nIt builds a bond.` },
  { id: "v27", title: "The 'Door in the Face'", type: "Negotiation", category: "viral", content: `Ask for something huge.\nThey say no.\nThen ask for what you really want.\nIt looks small by comparison.\nThey are more likely to say yes.\nStart big.\nLand where you want.` },
  { id: "v28", title: "The 'Foot in the Door'", type: "Sales", category: "viral", content: `Ask for something tiny.\n"Can I ask a quick question?"\nOnce they say yes,\nthey are committed to the conversation.\nSmall yes leads to big yes.\nBuild momentum.` },
  { id: "v29", title: "The 'Halo Effect'", type: "Branding", category: "viral", content: `If your design is beautiful,\npeople assume your code is good too.\nWe judge the book by the cover.\nMake the cover amazing.\nThe halo covers the rest.` },
  { id: "v30", title: "The 'Bystander Effect'", type: "Marketing", category: "viral", content: `Don't ask "Someone help me."\nAsk "You, in the red shirt, help me."\nIn marketing, don't say "Hey guys."\nSay "Hey designers."\nCall them out.\nThey will listen.` },
  { id: "v31", title: "The 'Primacy Effect'", type: "Content", category: "viral", content: `People remember the first thing you say.\nDon't waste the hook.\n"Hello, welcome to my video" is trash.\nStart with the punchline.\nGrab them instantly.` },
  { id: "v32", title: "The 'Recency Effect'", type: "Content", category: "viral", content: `People remember the last thing you say.\nEnd with a bang.\nA call to action.\nA mic drop.\nDon't fade out.\nFinish strong.` },
  { id: "v33", title: "The 'Framing Effect'", type: "Sales", category: "viral", content: `It's not "90% fat free."\nIt's "10% fat."\nSame thing.\nDifferent frame.\nDon't say "It costs $100."\nSay "It saves you $1000."\nFrame the gain.` },
  { id: "v34", title: "The 'Confirmation Bias'", type: "Marketing", category: "viral", content: `People want to be right.\nTell them what they already suspect.\n"You aren't lazy, you are burnt out."\nThey will love you for validating them.\nValidation creates connection.` },
  { id: "v35", title: "The 'Gambler's Fallacy'", type: "Mindset", category: "viral", content: `Just because you failed 10 times,\ndoesn't mean you are due for a win.\nThe universe doesn't owe you.\nYou have to earn it.\nEvery time.\nDon't rely on luck.` },
  { id: "v36", title: "The 'Availability Heuristic'", type: "Marketing", category: "viral", content: `If they can remember it easily,\nthey think it's important.\nBe memorable.\nUse rhymes.\nUse bold colors.\nBe the thing they can't forget.` },
  { id: "v37", title: "The 'Bandwagon Effect'", type: "Social Proof", category: "viral", content: `"Everyone is doing it."\nIt's the most powerful sales pitch.\nShow the movement.\nShow the trend.\nPeople hate being left behind.` },
  { id: "v38", title: "The 'Dunning-Kruger' Effect", type: "Mindset", category: "viral", content: `Beginners think they know everything.\nExperts know they know nothing.\nStay humble.\nKeep learning.\nThe moment you think you know it all,\nyou are done.` },
  { id: "v39", title: "The 'Endowment Effect'", type: "Sales", category: "viral", content: `We value what we own.\nGive them a free trial.\nOnce they "own" it,\nthey don't want to give it back.\nPossession creates value.` },
  { id: "v40", title: "The 'Choice Paradox'", type: "Sales", category: "viral", content: `Too many choices paralyze.\nDon't offer 10 packages.\nOffer 3.\nOr 1.\nMake it easy to buy.\nConfusion kills conversion.` },
  { id: "v41", title: "The 'Scarcity' Principle", type: "Sales", category: "viral", content: `Less supply = High demand.\nLimit the spots.\nLimit the time.\nCreate the rush.\nFOMO is real.` },
  { id: "v42", title: "The 'Authority' Principle", type: "Branding", category: "viral", content: `Wear the uniform.\nUse the jargon.\nLook the part.\nPeople follow leaders.\nBe the leader.` },
  { id: "v43", title: "The 'Consistency' Principle", type: "Sales", category: "viral", content: `Get them to say "Yes" to a small thing.\n"Do you want to grow?"\n"Yes."\n"Do you want to see how?"\n"Yes."\n"Do you want to buy?"\n"Yes."\nConsistency is a slippery slope.` },
  { id: "v44", title: "The 'Liking' Principle", type: "Branding", category: "viral", content: `Be likeable.\nSmile.\nCompliment.\nFind common ground.\nPeople buy from friends.\nBe a friend.` },
  { id: "v45", title: "The 'Consensus' Principle", type: "Social Proof", category: "viral", content: `Show the reviews.\nShow the numbers.\n"5,000 people can't be wrong."\nSafety in numbers.` },
  { id: "v46", title: "The 'Contrast' Principle", type: "Pricing", category: "viral", content: `Show the $10k option first.\nThe $2k option looks cheap.\nContrast creates value.\nNever present in a vacuum.` },
  { id: "v47", title: "The 'Reciprocity' Principle", type: "Marketing", category: "viral", content: `Give value first.\nFree guide.\nFree tip.\nThey will feel indebted.\nAnd they will pay you back.` },
  { id: "v48", title: "The 'Story' Bias", type: "Content", category: "viral", content: `Facts tell.\nStories sell.\nDon't give data.\nGive the narrative.\nWe are wired for stories.` },
  { id: "v49", title: "The 'Negativity' Bias", type: "Content", category: "viral", content: `We pay attention to danger.\n"Stop doing this."\n"Don't make this mistake."\nNegative hooks work.\nUse them responsibly.` },
  { id: "v50", title: "The 'Novelty' Bias", type: "Content", category: "viral", content: `We love new things.\n"New strategy."\n"New tool."\n"New hack."\nKeep it fresh.\nBoredom is the enemy.` },
  { id: "v51", title: "The 'Simplicity' Bias", type: "Content", category: "viral", content: `We prefer simple explanations.\nDon't use big words.\nUse simple ones.\nSmart people explain simply.\nBe clear, not clever.` },
  { id: "v52", title: "The 'Curiosity' Gap", type: "Content", category: "viral", content: `Tell them what.\nBut not how.\n"I made $10k in a day."\n"Here is how..."\nMake them click to close the gap.` },
  { id: "v53", title: "The 'Open Loop'", type: "Content", category: "viral", content: `Start a story.\nDon't finish it immediately.\n"I almost lost everything..."\n"But first, let me tell you..."\nKeep them watching.` },
  { id: "v54", title: "The 'Pattern Interrupt'", type: "Content", category: "viral", content: `Do something unexpected.\nWear a weird hat.\nStand on a table.\nBreak the scroll.\nAttention is the currency.` },
  { id: "v55", title: "The 'Call to Action'", type: "Content", category: "viral", content: `Tell them what to do.\n"Like."\n"Comment."\n"Share."\nIf you don't ask,\nthey won't do it.` },
  { id: "v56", title: "The 'Value' Stack", type: "Offer", category: "viral", content: `Stack the value.\n"You get this."\n"And this."\n"And this."\nMake the offer irresistible.\nOverwhelm them with value.` },
  { id: "v57", title: "The 'Risk' Reversal", type: "Offer", category: "viral", content: `Take the risk on you.\n"Money back guarantee."\n"Cancel anytime."\nMake it safe to say yes.` },
  { id: "v58", title: "The 'Urgency' Trigger", type: "Offer", category: "viral", content: `Time is running out.\n"Only 24 hours."\n"Last chance."\nForce the decision.` },
  { id: "v59", title: "The 'Exclusivity' Trigger", type: "Offer", category: "viral", content: `Not for everyone.\n"Application only."\n"Invite only."\nWe want what is hard to get.` },
  { id: "v60", title: "The 'Identity' Shift", type: "Marketing", category: "viral", content: `Don't sell a product.\nSell a new identity.\n"Become a founder."\n"Become a creator."\nPeople buy who they want to be.` },
  { id: "v61", title: "The 'Enemy' Narrative", type: "Marketing", category: "viral", content: `Pick an enemy.\n"The algorithm."\n"Bad clients."\n"Hourly billing."\nUnite against a common foe.\nIt builds a tribe.` },
  { id: "v62", title: "The 'Secret' Reveal", type: "Content", category: "viral", content: `Everyone loves a secret.\n"The secret to..."\n"What they don't tell you..."\nMake them feel like insiders.` },
  { id: "v63", title: "The 'Prediction'", type: "Content", category: "viral", content: `Predict the future.\n"In 2027..."\n"The next big thing is..."\nBe the visionary.\nPeople follow vision.` },
  { id: "v64", title: "The 'Contrarian' Take", type: "Content", category: "viral", content: `Go against the grain.\n"Why hustle culture is dead."\n"Why you shouldn't wake up at 5am."\nControversy creates conversation.` },
  { id: "v65", title: "The 'Vulnerability' Share", type: "Content", category: "viral", content: `Share a weakness.\n"I struggle with..."\n"I'm scared of..."\nIt makes you real.\nAnd relatable.` },
  { id: "v66", title: "The 'Behind the Curtain'", type: "Content", category: "viral", content: `Show the process.\nHow the sausage is made.\nPeople are curious.\nSatisfy the curiosity.` },
  { id: "v67", title: "The 'Transformation'", type: "Content", category: "viral", content: `Show the change.\nFat to fit.\nPoor to rich.\nSad to happy.\nWe love a transformation.` },
  { id: "v68", title: "The 'Listicle'", type: "Content", category: "viral", content: `3 ways to...\n5 tips for...\n7 hacks to...\nLists are easy to consume.\nAnd easy to share.` },
  { id: "v69", title: "The 'How To'", type: "Content", category: "viral", content: `Teach a skill.\nStep by step.\nPractical value.\nSaveable content.` },
  { id: "v70", title: "The 'Why' Explain", type: "Content", category: "viral", content: `Explain the mechanism.\n"Why this works."\n"The science behind..."\nMake them smarter.` },
  { id: "v71", title: "The 'Myth' Bust", type: "Content", category: "viral", content: `Stop believing this lie.\n"SEO is dead."\n"Email is dead."\nCorrect the misconception.\nBe the truth teller.` },
  { id: "v72", title: "The 'Trend' Jack", type: "Content", category: "viral", content: `Take a trending topic.\nApply it to your niche.\n"What the Barbie movie teaches us about marketing."\nRide the wave.` },
  { id: "v73", title: "The 'Q&A' Format", type: "Content", category: "viral", content: `Ask a question.\nAnswer it.\nSimple.\nEffective.\nDirect.` },
  { id: "v74", title: "The 'Interview' Clip", type: "Content", category: "viral", content: `Clip a podcast.\nPut captions on it.\nLet someone else be the expert.\nYou are the curator.` },
  { id: "v75", title: "The 'Meme' Format", type: "Content", category: "viral", content: `Use a meme template.\nMake it about your niche.\nHumor spreads fast.\nDon't be boring.` },
      
      // POV (Point of View - Short-form social content)
      { id: 'pov1', title: "The 'Overnight Success' Reality", type: 'Relatable', category: 'pov', duration: 12, tags: ['POV', 'Growth'], content: `POV: You see another 'overnight success' story but you know they've been grinding for 7 years.\n(Visual: Sipping coffee with a skeptical/knowing look. Audio: 'Funny/Skeptical Sound')` },
      { id: 'pov2', title: 'Client Ghosting', type: 'Struggle', category: 'pov', duration: 15, tags: ['POV', 'Sales'], content: `POV: The client who said 'budget isn't an issue' just ghosted you after seeing the proposal.\n(Visual: Staring blankly at laptop screen, then slowly closing it. Audio: 'Crickets' or 'Sad Violin')` },
      { id: 'pov3', title: 'Freelancer Weekend', type: 'Lifestyle', category: 'pov', duration: 17, tags: ['POV', 'Lifestyle'], content: `POV: Your friends are out partying on Friday night but you have a deadline.\n(Visual: Split screen - Left: Party footage (stock), Right: You typing furiously in dark room. Audio: 'Party music muffled vs. Loud typing')` },
      { id: 'pov4', title: "The 'Quick Call'", type: 'Boundaries', category: 'pov', duration: 13, tags: ['POV', 'Boundaries'], content: `POV: A client asks for a 'quick 5-minute call' that turns into a 2-hour strategy session.\n(Visual: Time lapse of you aging/skeleton waiting. Audio: 'Tick Tock' sound effect)` },
      { id: 'pov5', title: 'Payment Day', type: 'Win', category: 'pov', duration: 13, tags: ['POV', 'Win'], content: `POV: The Stripe notification hits your phone while you're grocery shopping.\n(Visual: Checking phone, small smirk, putting the 'fancy' cheese in the cart. Audio: 'Cha-ching' or 'Hallelujah')` },
      { id: 'pov6', title: 'Scope Creep', type: 'Struggle', category: 'pov', duration: 11, tags: ['POV', 'Boundaries'], content: `POV: The client says 'just one small tweak' for the 10th time.\n(Visual: Eye twitch or deep breath. Audio: 'Screaming internally' sound)` },
      { id: 'pov7', title: 'Corporate vs. Freedom', type: 'Lifestyle', category: 'pov', duration: 12, tags: ['POV', 'Lifestyle'], content: `POV: Remembering your old boss while you work from a coffee shop at 11 AM.\n(Visual: Peaceful sip of latte, looking out window. Audio: 'Peaceful/Lo-fi')` },
      { id: 'pov8', title: 'Tax Season', type: 'Relatable', category: 'pov', duration: 13, tags: ['POV', 'Finance'], content: `POV: You made $10k this month but realized you didn't save for taxes.\n(Visual: Celebration turning into panic. Audio: 'Oh no, oh no, oh no no no')` },
      { id: 'pov9', title: "The 'Discount' Ask", type: 'Boundaries', category: 'pov', duration: 10, tags: ['POV', 'Sales'], content: `POV: Someone asks for a 'friends and family' discount.\n(Visual: Laughing, then sudden serious face. Audio: 'Laugh track cuts to silence')` },
      { id: 'pov10', title: 'Sending the Invoice', type: 'Win', category: 'pov', duration: 9, tags: ['POV', 'Sales'], content: `POV: Hitting 'send' on a 5-figure invoice.\n(Visual: Slow motion finger press on enter key. Audio: 'Dramatic cinematic boom')` },
      { id: 'pov11', title: 'Imposter Syndrome', type: 'Mindset', category: 'pov', duration: 14, tags: ['POV', 'Mindset'], content: `POV: You just closed a deal you feel unqualified for.\n(Visual: 'Fake it till you make it' confident walk, then hyperventilating around corner. Audio: 'Confident music cuts to panic')` },
      { id: 'pov12', title: 'No Days Off', type: 'Lifestyle', category: 'pov', duration: 10, tags: ['POV', 'Lifestyle'], content: `POV: You're on 'vacation' but checking Slack by the pool.\n(Visual: Beautiful view, but phone is in foreground. Audio: 'Tropical music')` },
      { id: 'pov13', title: "The 'Idea' Guy", type: 'Relatable', category: 'pov', duration: 10, tags: ['POV', 'Sales'], content: `POV: Your friend pitches you an 'app idea' and wants you to build it for equity.\n(Visual: Blank stare. Audio: 'Silence')` },
      { id: 'pov14', title: 'First Hire', type: 'Growth', category: 'pov', duration: 9, tags: ['POV', 'Growth'], content: `POV: You finally hired someone to do the tasks you hate.\n(Visual: Dancing/Celebrating while doing nothing. Audio: 'Freedom')` },
      { id: 'pov15', title: '6 AM Club', type: 'Lifestyle', category: 'pov', duration: 11, tags: ['POV', 'Lifestyle'], content: `POV: Waking up at 5 AM to grind while the world sleeps.\n(Visual: Dark room, coffee pouring, laptop glow. Audio: 'Motivational speech')` },
      { id: 'pov16', title: 'Bad Wifi', type: 'Struggle', category: 'pov', duration: 12, tags: ['POV', 'Lifestyle'], content: `POV: You're a digital nomad but the Airbnb wifi is 2Mbps.\n(Visual: Holding laptop out window/balcony trying to get signal. Audio: 'Dial-up internet sound')` },
      { id: 'pov17', title: 'Client Approval', type: 'Win', category: 'pov', duration: 11, tags: ['POV', 'Win'], content: `POV: The client approves the project with 'No changes needed'.\n(Visual: Shocked face, checking email again to be sure. Audio: 'Angelic choir')` },
      { id: 'pov18', title: 'Networking Events', type: 'Relatable', category: 'pov', duration: 11, tags: ['POV', 'Marketing'], content: `POV: Trying to explain what you do to a boomer at a networking event.\n(Visual: Confused hand gestures. Audio: 'Confused math lady sound')` },
      { id: 'pov19', title: "The 'Guru' Ad", type: 'Relatable', category: 'pov', duration: 11, tags: ['POV', 'Marketing'], content: `POV: Seeing another 20-year-old 'business coach' in a rented Lambo.\n(Visual: Eye roll so hard it hurts. Audio: 'Oh brother, this guy stinks')` },
      { id: 'pov20', title: 'Inbox Zero', type: 'Win', category: 'pov', duration: 7, tags: ['POV', 'Productivity'], content: `POV: You finally hit Inbox Zero.\n(Visual: Closing laptop with satisfaction. Audio: 'Mission accomplished')` },
      { id: 'pov21', title: "The 'Unpaid Invoice' Panic", type: 'Struggle', category: 'pov', duration: 9, tags: ['POV', 'Finance'], content: `POV: It's been 31 days and the invoice is still 'pending'.\n(Visual: Refreshing banking app aggressively. Audio: 'Suspenseful music')` },
      { id: 'pov22', title: "The 'Zoom Camera' Fail", type: 'Relatable', category: 'pov', duration: 15, tags: ['POV', 'Relatable'], content: `POV: You join the client call and realize your camera was on while you were eating.\n(Visual: Frantic chewing and reaching for the 'Stop Video' button. Audio: 'Oh no no no')` },
      { id: 'pov23', title: "The 'Passive Income' Reality", type: 'Relatable', category: 'pov', duration: 12, tags: ['POV', 'Reality'], content: `POV: You spent 100 hours building a 'passive' income stream and made $4.\n(Visual: Staring at the $4.00 dashboard with a single tear. Audio: 'Sad trombone')` },
      { id: 'pov24', title: "Client 'Emergency'", type: 'Boundaries', category: 'pov', duration: 12, tags: ['POV', 'Boundaries'], content: `POV: Client marks email as 'URGENT' and it's just a font change.\n(Visual: Reading phone, deep sigh, putting phone face down. Audio: 'Bruh sound effect')` },
      { id: 'pov25', title: 'The 2 AM Idea', type: 'Mindset', category: 'pov', duration: 13, tags: ['POV', 'Mindset'], content: `POV: You're trying to sleep but your brain just invented a new business model.\n(Visual: Lying in bed, eyes wide open, reaching for notes app. Audio: 'Brainstorming music')` },
      { id: 'pov26', title: 'Coffee Shop Wifi', type: 'Struggle', category: 'pov', duration: 13, tags: ['POV', 'Lifestyle'], content: `POV: You bought a $7 latte just for the wifi and it's down.\n(Visual: Sipping coffee angrily while staring at 'No Internet' dino. Audio: 'Curb Your Enthusiasm theme')` },
      { id: 'pov27', title: "The 'Final' File", type: 'Relatable', category: 'pov', duration: 8, tags: ['POV', 'Relatable'], content: `POV: Saving the file as 'Project_Final_Final_v3_ACTUALLY_FINAL.pdf'.\n(Visual: Typing the filename with aggressive keystrokes. Audio: 'Keyboard ASMR')` },
      { id: 'pov28', title: 'Tax Write-Offs', type: 'Finance', category: 'pov', duration: 12, tags: ['POV', 'Finance'], content: `POV: Buying anything and asking 'Is this a business expense?'\n(Visual: Holding up a random object (like a plant) and nodding. Audio: 'Money money money')` },
      { id: 'pov29', title: 'LinkedIn DMs', type: 'Relatable', category: 'pov', duration: 11, tags: ['POV', 'Marketing'], content: `POV: Opening LinkedIn to 15 'I'd love to pick your brain' messages.\n(Visual: Scrolling phone with a tired face. Audio: 'Nope nope nope')` },
      { id: 'pov30', title: "The 'Big Break'", type: 'Win', category: 'pov', duration: 10, tags: ['POV', 'Win'], content: `POV: That one viral video that changed your entire business.\n(Visual: Watching analytics graph go vertical. Audio: 'Rocket launch sound')` },
      { id: 'pov31', title: 'Working From Home', type: 'Lifestyle', category: 'pov', duration: 14, tags: ['POV', 'Lifestyle'], content: `POV: You haven't left the house in 3 days and the delivery guy is your best friend.\n(Visual: Opening door in pajamas, waving enthusiastically. Audio: 'Hello darkness my old friend')` },
      { id: 'pov32', title: "The 'Strategy' Call", type: 'Relatable', category: 'pov', duration: 12, tags: ['POV', 'Sales'], content: `POV: The client spends 45 minutes talking about their dog on a billed call.\n(Visual: Nodding politely while muting to laugh. Audio: 'Blah blah blah')` },
      { id: 'pov33', title: 'Software Subscriptions', type: 'Finance', category: 'pov', duration: 12, tags: ['POV', 'Finance'], content: `POV: Checking your credit card statement and seeing $500 in SaaS tools you don't use.\n(Visual: Scrolling statement, eyes widening. Audio: 'Vine boom sound')` },
      { id: 'pov34', title: "The 'Influencer' Rate", type: 'Pricing', category: 'pov', duration: 12, tags: ['POV', 'Pricing'], content: `POV: An influencer asks to pay you in 'exposure' instead of cash.\n(Visual: Pointing to rent bill. Audio: 'Does that look like money to you?')` },
      { id: 'pov35', title: 'Deadline Mode', type: 'Focus', category: 'pov', duration: 11, tags: ['POV', 'Productivity'], content: `POV: It's 11:58 PM and the deadline is midnight.\n(Visual: Typing at light speed, sweat on brow. Audio: 'Mario Kart final lap music')` },
      { id: 'pov36', title: "The 'Perfect' Setup", type: 'Lifestyle', category: 'pov', duration: 10, tags: ['POV', 'Productivity'], content: `POV: Spending 2 hours organizing your desk instead of working.\n(Visual: Aligning pens, adjusting monitor, not typing. Audio: 'Satisfying cleaning sound')` },
      { id: 'pov37', title: 'Client Feedback', type: 'Struggle', category: 'pov', duration: 8, tags: ['POV', 'Sales'], content: `POV: 'Can we make the logo bigger and add more pop?'\n(Visual: Facepalm. Audio: 'Windows error sound')` },
      { id: 'pov38', title: "The 'Solo' Founder", type: 'Relatable', category: 'pov', duration: 11, tags: ['POV', 'Growth'], content: `POV: You are the CEO, the janitor, the marketing team, and the support desk.\n(Visual: Changing hats/outfits rapidly. Audio: 'I'm every woman/man')` },
      { id: 'pov39', title: 'Cold Emailing', type: 'Sales', category: 'pov', duration: 10, tags: ['POV', 'Sales'], content: `POV: Sending 50 personalized emails and getting 0 replies.\n(Visual: Staring at empty inbox, tumbleweed rolling. Audio: 'Sound of silence')` },
      { id: 'pov40', title: 'The First Sale', type: 'Win', category: 'pov', duration: 9, tags: ['POV', 'Win'], content: `POV: You made your first $1 online from a stranger.\n(Visual: Jumping on bed, screaming silently. Audio: 'Celebration')` },
      { id: 'pov41', title: 'Meeting That Could Be An Email', type: 'Relatable', category: 'pov', duration: 11, tags: ['POV', 'Productivity'], content: `POV: Sitting in a 1-hour meeting that could have been a 2-sentence email.\n(Visual: Dead eyes, slowly sliding down chair. Audio: 'Wasted time')` },
      { id: 'pov42', title: "The 'Visionary' Client", type: 'Struggle', category: 'pov', duration: 9, tags: ['POV', 'Sales'], content: `POV: Client has a 'billion dollar idea' but a $500 budget.\n(Visual: Trying not to laugh. Audio: 'Clown music')` },
      { id: 'pov43', title: 'Quarterly Taxes', type: 'Finance', category: 'pov', duration: 11, tags: ['POV', 'Finance'], content: `POV: Sending 30% of your hard-earned money to the IRS.\n(Visual: Handing over cash with tears in eyes. Audio: 'Goodbye my lover')` },
      { id: 'pov44', title: "The 'Niche' Pivot", type: 'Strategy', category: 'pov', duration: 10, tags: ['POV', 'Strategy'], content: `POV: Deciding to pivot your entire business at 3 AM.\n(Visual: Manic energy, whiteboard full of scribbles. Audio: 'Crazy train')` },
      { id: 'pov45', title: 'Ignoring Red Flags', type: 'Relatable', category: 'pov', duration: 11, tags: ['POV', 'Mindset'], content: `POV: You took the client despite the red flags because you needed the cash.\n(Visual: Putting on clown makeup. Audio: 'Circus theme')` },
      { id: 'pov46', title: "The 'Freedom' Lie", type: 'Lifestyle', category: 'pov', duration: 11, tags: ['POV', 'Reality'], content: `POV: Quit 9-5 for 'freedom', now working 24/7.\n(Visual: Working in bed, working on toilet, working while eating. Audio: 'Work work work')` },
      { id: 'pov47', title: 'Content Batching', type: 'Marketing', category: 'pov', duration: 12, tags: ['POV', 'Content'], content: `POV: Changing your shirt 5 times to film 5 different videos in one day.\n(Visual: Rapidly changing tops, looking exhausted. Audio: 'Fashion show music')` },
      { id: 'pov48', title: "The 'Viral' Flop", type: 'Marketing', category: 'pov', duration: 11, tags: ['POV', 'Content'], content: `POV: You spent 3 days editing a video and it got 12 views.\n(Visual: Staring at screen, single tear. Audio: 'Sad flute')` },
      { id: 'pov49', title: 'Client Boundaries', type: 'Boundaries', category: 'pov', duration: 11, tags: ['POV', 'Boundaries'], content: `POV: Not replying to a client text on Sunday.\n(Visual: Looking at phone, putting it in drawer, walking away. Audio: 'Not today')` },
      { id: 'pov50', title: "The 'Overnight' Success", type: 'Mindset', category: 'pov', duration: 10, tags: ['POV', 'Mindset'], content: `POV: Someone asks how you got so lucky.\n(Visual: Flashback montage of sleepless nights and failures. Audio: 'Started from the bottom')` },
      
      // Team  
      { id: 't1', title: 'Meet the Team', type: 'Culture', category: 'team', duration: 15, tags: ['Team', 'Culture'], content: `This is Sarah.\nShe runs operations.\nWithout her,\nI'd be lost.\nHire people better than you.\nThen get out of their way.` },
      { id: 't2', title: 'Team Friday', type: 'Culture', category: 'team', duration: 14, tags: ['Team', 'Culture'], content: `Every Friday we celebrate wins.\nBig or small.\nIt builds momentum.\nIt builds culture.\nCelebrate your people.` },
      { id: 't3', title: 'Why We Work Remote', type: 'Philosophy', category: 'team', duration: 18, tags: ['Team', 'Culture'], content: `We don't have an office.\nWe work from anywhere.\nTalent is everywhere.\nOpportunity should be too.\nHire the best.\nNot the closest.` },
      { id: 't4', title: 'Our Values', type: 'Culture', category: 'team', duration: 16, tags: ['Team', 'Values'], content: `We value impact over hours.\nResults over busywork.\nHonesty over politics.\nThis is who we are.\nIf that resonates,\nJoin us.` },
      { id: 't5', title: 'Team Retreat', type: 'Culture', category: 'team', duration: 17, tags: ['Team', 'Growth'], content: `Once a year we gather.\nNo laptops.\nNo agendas.\nJust connection.\nRemote is great.\nBut nothing beats breaking bread together.` }
    ];
    
    const allTags = [...new Set(allScripts.flatMap(s => s.tags))].sort();
    
    // Filter scripts
    const filteredScripts = allScripts.filter(script => {
      if (script.category !== scriptActiveTab) return false;
      if (durationFilter === 'short' && script.duration >= 20) return false;
      if (durationFilter === 'long' && script.duration < 20) return false;
      if (selectedTags.size > 0 && !script.tags.some(tag => selectedTags.has(tag))) return false;
      return true;
    });
    
    const toggleTag = (tag) => {
      const newTags = new Set(selectedTags);
      if (newTags.has(tag)) {
        newTags.delete(tag);
      } else {
        newTags.add(tag);
      }
      setSelectedTags(newTags);
    };

    const ScriptCard = ({ id, title, type, content, duration, tags }) => (
      <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow group">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded font-medium">{type}</span>
              <span className="text-xs text-gray-500">~{duration} sec</span>
            </div>
            <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
            {tags && (
              <div className="flex flex-wrap gap-1 mb-3">
                {tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => copyToClipboard(content, id)}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-gray-100 rounded shrink-0"
          >
            {copiedId === id ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4 text-gray-600" />}
          </button>
        </div>
        
        <div className="bg-gray-50 p-4 rounded border border-gray-200 font-mono text-xs whitespace-pre-wrap text-gray-800 leading-relaxed max-h-64 overflow-y-auto mb-3">
          {content}
        </div>
        
        <div className="pt-3 border-t border-gray-200 text-xs text-gray-500 flex items-start gap-2">
          {platform === 'instagram' ? <Instagram className="h-3 w-3 mt-0.5 text-pink-600" /> : <Video className="h-3 w-3 mt-0.5" />}
          <span>
            {platform === 'instagram' 
              ? "IG Tip: Use trending audio at 5% volume. Cover image should be the hook text." 
              : "TikTok Tip: Add native text overlay for the hook. Cut silence aggressively."}
          </span>
        </div>
      </div>
    );

    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold tracking-tighter text-gray-900">Script Vault</h1>
              <p className="text-xl text-gray-600">
                330+ high-impact scripts ready for subtitles. Short lines. Natural pauses. No hype.
              </p>
            </div>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Platform Toggle */}
            <div className="flex items-center gap-2 bg-white p-1 rounded-md border border-gray-200">
              <button 
                onClick={() => setPlatform("instagram")}
                className={`px-4 py-2 text-sm rounded flex items-center gap-2 transition-colors ${
                  platform === "instagram" ? "bg-gray-100 text-gray-900 font-medium" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Instagram className="h-4 w-4" /> Instagram
              </button>
              <button 
                onClick={() => setPlatform("tiktok")}
                className={`px-4 py-2 text-sm rounded flex items-center gap-2 transition-colors ${
                  platform === "tiktok" ? "bg-gray-100 text-gray-900 font-medium" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Video className="h-4 w-4" /> TikTok
              </button>
            </div>

            {/* Duration Filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-600">Length:</span>
              <div className="flex gap-1 bg-white p-1 rounded-md border border-gray-200">
                {['all', 'short', 'long'].map(filter => (
                  <button
                    key={filter}
                    onClick={() => setDurationFilter(filter)}
                    className={`px-3 py-1 text-xs rounded transition-colors ${
                      durationFilter === filter 
                        ? 'bg-gray-100 text-gray-900 font-medium' 
                        : 'text-gray-600 hover:text-gray-900'
                    } ${filter === 'short' ? 'text-green-600' : ''} ${filter === 'long' ? 'text-blue-600' : ''}`}
                  >
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tag Filters */}
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200">
              <span className="text-xs font-medium text-gray-600 py-1">Topics:</span>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    selectedTags.has(tag)
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="space-y-6">
          <div className="flex gap-2 border-b border-gray-200 overflow-x-auto">
            {[
              { id: 'education', label: 'Education', icon: PenTool },
              { id: 'lifestyle', label: 'Lifestyle', icon: Mic },
              { id: 'social', label: 'Social Proof', icon: Users },
              { id: 'offer', label: 'Offers', icon: Zap },
              { id: 'viral', label: 'Viral Value', icon: Sparkles },
              { id: 'pov', label: 'POV', icon: User },
              { id: 'team', label: 'Team', icon: Users }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setScriptActiveTab(tab.id)}
                  className={`px-4 py-3 font-medium text-sm transition-colors flex items-center gap-2 whitespace-nowrap ${
                    scriptActiveTab === tab.id
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="h-4 w-4" /> {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScripts.map(script => (
              <ScriptCard key={script.id} {...script} />
            ))}
          </div>

          {filteredScripts.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No scripts match your filters. Try adjusting your selection.
            </div>
          )}
        </div>
      </div>
    );
  };

  // Main Layout
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 border-r border-gray-200 fixed h-full z-30 bg-white">
        <Sidebar />
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 border-b border-gray-200 bg-white z-40 flex items-center px-4 justify-between">
        <span className="font-bold tracking-tighter text-gray-900">ZARIEL & CO.</span>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-gray-600">
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-white pt-16">
          <Sidebar isMobile={true} />
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pt-16 md:pt-0 min-h-screen transition-all duration-300 ease-in-out">
        <div className="container py-8 md:py-12 max-w-5xl mx-auto px-4">
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'organic-calendar' && <OrganicCalendarPage />}
          {currentPage === 'paid-strategy' && <PaidStrategyPage />}
          {currentPage === 'memo' && <MemoPage />}
          {currentPage === 'cta-library' && <CTALibraryPage />}
          {currentPage === 'growth-toolkit' && <GrowthToolkitPage />}
          {currentPage === 'script-generator' && <ScriptGeneratorPage />}
        </div>
      </main>
    </div>
  );
}
