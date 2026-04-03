// ===== APP STATE =====
const state = {
    currentUser: null,
    jobs: [],
    appliedJobs: [],
    bookmarkedJobs: [],
    currentFilter: 'all',
    currentJob: null,
};

// ===== MOCK JOB DATA =====
const JOBS_DATA = [
    {
        id: 1,
        title: "Senior React Developer",
        company: "TechCorp Inc.",
        logo: "🏢",
        logoBg: "#6C63FF",
        type: "fulltime",
        location: "San Francisco, CA",
        salary: "$120K - $160K",
        salaryNum: 140000,
        posted: "2 days ago",
        description: "We're looking for a Senior React Developer to join our team and build cutting-edge web applications.",
        requirements: ["5+ years React experience", "TypeScript proficiency", "State management (Redux/Zustand)", "REST APIs & GraphQL"],
        benefits: ["Health Insurance", "Remote Flexibility", "Stock Options", "Unlimited PTO"],
        featured: true,
    },
    {
        id: 2,
        title: "UI/UX Designer",
        company: "DesignHub",
        logo: "🎨",
        logoBg: "#FF6B6B",
        type: "fulltime",
        location: "New York, NY",
        salary: "$90K - $120K",
        salaryNum: 105000,
        posted: "1 day ago",
        description: "Join our creative team to design beautiful and intuitive user experiences for millions of users.",
        requirements: ["3+ years UI/UX experience", "Figma mastery", "Design systems", "User research skills"],
        benefits: ["Creative Freedom", "Health Benefits", "Learning Budget", "Team Retreats"],
        featured: true,
    },
    {
        id: 3,
        title: "Python Backend Engineer",
        company: "DataFlow",
        logo: "🐍",
        logoBg: "#00D2FF",
        type: "remote",
        location: "Remote",
        salary: "$110K - $145K",
        salaryNum: 127500,
        posted: "3 days ago",
        description: "Build scalable backend systems using Python, Django, and cloud technologies.",
        requirements: ["4+ years Python", "Django/Flask", "PostgreSQL", "AWS/GCP"],
        benefits: ["100% Remote", "Flexible Hours", "Home Office Setup", "Annual Bonus"],
        featured: true,
    },
    {
        id: 4,
        title: "Marketing Intern",
        company: "GrowthLab",
        logo: "📈",
        logoBg: "#00E676",
        type: "internship",
        location: "Austin, TX",
        salary: "$20/hr",
        salaryNum: 20,
        posted: "5 days ago",
        description: "Learn digital marketing strategies while contributing to real campaigns for top brands.",
        requirements: ["Marketing student", "Social media savvy", "Analytics basics", "Creative mindset"],
        benefits: ["Mentorship", "Certificate", "Networking", "Full-time potential"],
        featured: false,
    },
    {
        id: 5,
        title: "DevOps Engineer",
        company: "CloudNine",
        logo: "☁️",
        logoBg: "#FFD600",
        type: "fulltime",
        location: "Seattle, WA",
        salary: "$130K - $170K",
        salaryNum: 150000,
        posted: "1 day ago",
        description: "Manage and optimize our cloud infrastructure, CI/CD pipelines, and monitoring systems.",
        requirements: ["Kubernetes expertise", "Terraform/IaC", "CI/CD pipelines", "Linux administration"],
        benefits: ["Top Salary", "Stock Options", "Conference Budget", "Gym Membership"],
        featured: true,
    },
    {
        id: 6,
        title: "Part-time Content Writer",
        company: "MediaPulse",
        logo: "✍️",
        logoBg: "#FF9800",
        type: "parttime",
        location: "Remote",
        salary: "$40/hr",
        salaryNum: 40,
        posted: "4 days ago",
        description: "Create engaging blog posts, articles, and social media content for various clients.",
        requirements: ["Excellent writing skills", "SEO knowledge", "20 hrs/week availability", "Portfolio required"],
        benefits: ["Flexible Schedule", "Remote Work", "Creative Topics", "Performance Bonus"],
        featured: false,
    },
    {
        id: 7,
        title: "Flutter Developer",
        company: "AppWorks",
        logo: "📱",
        logoBg: "#2196F3",
        type: "remote",
        location: "Remote",
        salary: "$100K - $135K",
        salaryNum: 117500,
        posted: "6 days ago",
        description: "Build cross-platform mobile applications using Flutter and Dart for global clients.",
        requirements: ["2+ years Flutter", "Dart programming", "State management", "App Store deployment"],
        benefits: ["Remote First", "Equipment Provided", "Learning Budget", "Health Insurance"],
        featured: false,
    },
    {
        id: 8,
        title: "Data Analyst",
        company: "InsightCo",
        logo: "📊",
        logoBg: "#9C27B0",
        type: "fulltime",
        location: "Chicago, IL",
        salary: "$85K - $110K",
        salaryNum: 97500,
        posted: "2 days ago",
        description: "Analyze complex datasets to drive business decisions and create compelling visualizations.",
        requirements: ["SQL proficiency", "Python/R", "Tableau/PowerBI", "Statistics background"],
        benefits: ["Great Team", "Career Growth", "Health Benefits", "401k Match"],
        featured: true,
    },
];

// ===== SCREEN NAVIGATION =====
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');

    const nav = document.getElementById('bottomNav');
    if (['homeScreen', 'exploreScreen', 'applicationsScreen', 'profileScreen'].includes(screenId)) {
        nav.classList.remove('hidden');
    } else {
        nav.classList.add('hidden');
    }

    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.screen === screenId);
    });

    if (screenId === 'homeScreen') renderHome();
    if (screenId === 'exploreScreen') renderExplore();
    if (screenId === 'applicationsScreen') renderApplications();
}

// ===== BOTTOM NAV =====
function navTo(screenId, btn) {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    btn.classList.add('active');
    showScreen(screenId);
}

// ===== AUTH TABS =====
function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.auth-tab[data-tab="${tab}"]`).classList.add('active');
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    document.getElementById(tab === 'login' ? 'loginForm' : 'registerForm').classList.add('active');
}

// ===== TOGGLE PASSWORD =====
function togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    const icon = btn.querySelector('i');
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
    }
}

// ===== TOAST =====
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
    toast.className = `toast ${type} show`;
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== LOADING STATE =====
function setLoading(btn, loading) {
    const text = btn.querySelector('.btn-text');
    const loader = btn.querySelector('.btn-loader');
    if (loading) {
        text.style.display = 'none';
        loader.style.display = 'inline';
        btn.disabled = true;
    } else {
        text.style.display = 'inline';
        loader.style.display = 'none';
        btn.disabled = false;
    }
}

// ===== REGISTER =====
async function handleRegister(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.btn-primary');
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const role = document.getElementById('regRole').value.trim() || 'Job Seeker';
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    if (password !== confirmPassword) {
        showToast('Passwords do not match!', 'error');
        return;
    }

    setLoading(btn, true);

    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, role, password }),
        });

        const data = await response.json();

        if (data.success) {
            showToast('Account created successfully! 🎉');
            state.currentUser = data.user;
            localStorage.setItem('jobnest_user', JSON.stringify(data.user));
            setTimeout(() => showScreen('homeScreen'), 800);
        } else {
            showToast(data.message || 'Registration failed', 'error');
        }
    } catch (err) {
        showToast('Server error. Please try again.', 'error');
    }

    setLoading(btn, false);
}

// ===== LOGIN =====
async function handleLogin(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.btn-primary');
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    setLoading(btn, true);

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (data.success) {
            showToast('Welcome back! 👋');
            state.currentUser = data.user;
            localStorage.setItem('jobnest_user', JSON.stringify(data.user));
            setTimeout(() => showScreen('homeScreen'), 800);
        } else {
            showToast(data.message || 'Login failed', 'error');
        }
    } catch (err) {
        showToast('Server error. Please try again.', 'error');
    }

    setLoading(btn, false);
}

// ===== SOCIAL LOGIN (Demo) =====
function socialLogin(provider) {
    const name = `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`;
    const email = `user@${provider}.com`;
    state.currentUser = { name, email, role: 'Professional' };
    localStorage.setItem('jobnest_user', JSON.stringify(state.currentUser));
    showToast(`Signed in with ${provider}! 🎉`);
    setTimeout(() => showScreen('homeScreen'), 800);
}

// ===== LOGOUT =====
function handleLogout() {
    state.currentUser = null;
    state.appliedJobs = [];
    state.bookmarkedJobs = [];
    localStorage.removeItem('jobnest_user');
    showToast('Logged out successfully');
    setTimeout(() => showScreen('authScreen'), 500);
}

// ===== RENDER JOBS =====
function createJobCardHorizontal(job) {
    return `
        <div class="job-card-horizontal" onclick="openJobDetail(${job.id})">
            <div class="job-card-top">
                <div class="company-logo" style="background:${job.logoBg}">${job.logo}</div>
                <span class="job-type-badge ${job.type}">${job.type}</span>
            </div>
            <h3>${job.title}</h3>
            <p class="job-company">${job.company}</p>
            <div class="job-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                <span><i class="fas fa-clock"></i> ${job.posted}</span>
            </div>
            <div class="job-salary">${job.salary}/yr</div>
        </div>
    `;
}

function createJobCardVertical(job) {
    const isApplied = state.appliedJobs.includes(job.id);
    const isBookmarked = state.bookmarkedJobs.includes(job.id);
    return `
        <div class="job-card-vertical" onclick="openJobDetail(${job.id})">
            <div class="company-logo" style="background:${job.logoBg}">${job.logo}</div>
            <div class="job-info">
                <div class="job-info-top">
                    <h3>${job.title}</h3>
                    <button class="bookmark-btn ${isBookmarked ? 'active' : ''}" onclick="event.stopPropagation(); toggleBookmarkJob(${job.id}, this)">
                        <i class="${isBookmarked ? 'fas' : 'far'} fa-bookmark"></i>
                    </button>
                </div>
                <p class="company-name">${job.company} • ${job.location}</p>
                <div class="job-meta">
                    <span class="job-type-badge ${job.type}" style="font-size:0.65rem; padding:3px 8px;">${job.type}</span>
                    <span style="margin-left:auto;"><i class="fas fa-clock"></i> ${job.posted}</span>
                </div>
                <div class="job-salary-sm">${job.salary}/yr</div>
                ${isApplied ? '<span class="app-status accepted" style="margin-top:6px;">Applied ✓</span>' : ''}
            </div>
        </div>
    `;
}

// ===== RENDER HOME =====
function renderHome() {
    if (state.currentUser) {
        document.getElementById('userName').textContent = state.currentUser.name;
        document.getElementById('profileName').textContent = state.currentUser.name;
        document.getElementById('profileEmail').textContent = state.currentUser.email;
        document.getElementById('profileRole').textContent = state.currentUser.role || 'Job Seeker';
    }

    document.getElementById('totalJobs').textContent = JOBS_DATA.length;
    document.getElementById('appliedCount').textContent = state.appliedJobs.length;

    const featured = JOBS_DATA.filter(j => j.featured);
    document.getElementById('featuredJobs').innerHTML = featured.map(createJobCardHorizontal).join('');

    const filtered = getFilteredJobs();
    document.getElementById('recentJobs').innerHTML = filtered.map(createJobCardVertical).join('');
}

// ===== RENDER EXPLORE =====
function renderExplore() {
    const filtered = getFilteredJobs('explore');
    document.getElementById('exploreJobs').innerHTML = filtered.length > 0
        ? filtered.map(createJobCardVertical).join('')
        : '<p style="text-align:center;color:var(--text-muted);padding:3rem 0;">No jobs found 😔</p>';
}

// ===== RENDER APPLICATIONS =====
function renderApplications() {
    const applied = JOBS_DATA.filter(j => state.appliedJobs.includes(j.id));
    document.getElementById('applicationsList').innerHTML = applied.length > 0
        ? applied.map(j => `
            <div class="job-card-vertical" onclick="openJobDetail(${j.id})">
                <div class="company-logo" style="background:${j.logoBg}">${j.logo}</div>
                <div class="job-info">
                    <h3>${j.title}</h3>
                    <p class="company-name">${j.company}</p>
                    <span class="app-status pending">Pending Review</span>
                </div>
            </div>
        `).join('')
        : '<p style="text-align:center;color:var(--text-muted);padding:3rem 0;">No applications yet 📋</p>';
}

// ===== FILTERS =====
function getFilteredJobs(source = 'home') {
    const searchInput = source === 'explore'
        ? document.getElementById('exploreSearchInput')?.value?.toLowerCase()
        : document.getElementById('searchInput')?.value?.toLowerCase();

    let filtered = JOBS_DATA;

    if (state.currentFilter !== 'all') {
        filtered = filtered.filter(j => j.type === state.currentFilter);
    }

    if (searchInput) {
        filtered = filtered.filter(j =>
            j.title.toLowerCase().includes(searchInput) ||
            j.company.toLowerCase().includes(searchInput) ||
            j.location.toLowerCase().includes(searchInput)
        );
    }

    return filtered;
}

function filterJobs(source) {
    if (source === 'explore') {
        renderExplore();
    } else {
        renderHome();
    }
}

function setFilter(filter, btn) {
    state.currentFilter = filter;
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    renderHome();
    renderExplore();
}

function toggleFilters() {
    document.getElementById('filterPanel').classList.toggle('hidden');
}

// ===== JOB DETAIL =====
function openJobDetail(jobId) {
    const job = JOBS_DATA.find(j => j.id === jobId);
    if (!job) return;
    state.currentJob = job;

    const isApplied = state.appliedJobs.includes(job.id);
    const isBookmarked = state.bookmarkedJobs.includes(job.id);

    document.getElementById('bookmarkIcon').className = isBookmarked ? 'fas fa-bookmark' : 'far fa-bookmark';

    document.getElementById('jobDetailContent').innerHTML = `
        <div class="detail-company-logo" style="background:${job.logoBg}">${job.logo}</div>
        <h1>${job.title}</h1>
        <p class="detail-company-name">${job.company} • ${job.location}</p>

        <div class="detail-tags">
            <span class="detail-tag"><i class="fas fa-briefcase"></i> ${job.type}</span>
            <span class="detail-tag"><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
            <span class="detail-tag"><i class="fas fa-clock"></i> ${job.posted}</span>
            <span class="detail-tag"><i class="fas fa-dollar-sign"></i> ${job.salary}</span>
        </div>

        <div class="detail-section">
            <h3>Job Description</h3>
            <p>${job.description}</p>
        </div>

        <div class="detail-section">
            <h3>Requirements</h3>
            <ul>
                ${job.requirements.map(r => `<li>${r}</li>`).join('')}
            </ul>
        </div>

        <div class="detail-section">
            <h3>Benefits & Perks</h3>
            <ul>
                ${job.benefits.map(b => `<li>${b}</li>`).join('')}
            </ul>
        </div>
    `;

    // Apply section
    let applyHTML = `
        <div class="apply-section">
            <div class="salary-info">
                <div class="amount">${job.salary}</div>
                <div class="period">per year</div>
            </div>
            <button class="apply-btn ${isApplied ? 'applied' : ''}" id="applyBtn" onclick="applyToJob(${job.id})">
                ${isApplied ? '✓ Applied' : 'Apply Now'}
            </button>
        </div>
    `;

    // Remove existing apply section if any
    const existing = document.querySelector('.apply-section');
    if (existing) existing.remove();

    document.querySelector('.detail-container').insertAdjacentHTML('beforeend', applyHTML);

    showScreen('jobDetailScreen');
}

// ===== APPLY =====
async function applyToJob(jobId) {
    if (state.appliedJobs.includes(jobId)) return;

    const btn = document.getElementById('applyBtn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

    try {
        const response = await fetch('/api/jobs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jobId,
                userId: state.currentUser?.email,
                action: 'apply'
            }),
        });

        const data = await response.json();

        if (data.success) {
            state.appliedJobs.push(jobId);
            btn.classList.add('applied');
            btn.innerHTML = '✓ Applied';
            showToast('Application sent successfully! 🚀');
        }
    } catch (err) {
        // Fallback for demo
        state.appliedJobs.push(jobId);
        btn.classList.add('applied');
        btn.innerHTML = '✓ Applied';
        showToast('Application sent successfully! 🚀');
    }
}

// ===== BOOKMARK =====
function toggleBookmarkJob(jobId, btn) {
    const idx = state.bookmarkedJobs.indexOf(jobId);
    if (idx > -1) {
        state.bookmarkedJobs.splice(idx, 1);
        btn.classList.remove('active');
        btn.innerHTML = '<i class="far fa-bookmark"></i>';
    } else {
        state.bookmarkedJobs.push(jobId);
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-bookmark"></i>';
    }
}

function toggleBookmark() {
    if (!state.currentJob) return;
    const jobId = state.currentJob.id;
    const idx = state.bookmarkedJobs.indexOf(jobId);
    const icon = document.getElementById('bookmarkIcon');

    if (idx > -1) {
        state.bookmarkedJobs.splice(idx, 1);
        icon.className = 'far fa-bookmark';
    } else {
        state.bookmarkedJobs.push(jobId);
        icon.className = 'fas fa-bookmark';
    }
}

// ===== NOTIFICATIONS =====
function showNotifications() {
    showToast('🔔 3 new job matches found!');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    // Check saved user
    const savedUser = localStorage.getItem('jobnest_user');
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
    }

    // Splash screen animation
    setTimeout(() => {
        if (state.currentUser) {
            showScreen('homeScreen');
        } else {
            document.getElementById('splashScreen').classList.remove('active');
            document.getElementById('onboardingScreen').classList.add('active');
        }
    }, 2500);

    // Load jobs from API if available
    fetchJobsFromAPI();
});

// ===== FETCH JOBS FROM API =====
async function fetchJobsFromAPI() {
    try {
        const response = await fetch('/api/jobs');
        if (response.ok) {
            const data = await response.json();
            if (data.jobs && data.jobs.length > 0) {
                // Merge API jobs with mock data
                state.jobs = data.jobs;
            }
        }
    } catch (err) {
        // Use mock data if API not available
    }
}