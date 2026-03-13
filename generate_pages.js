const fs = require('fs');
const path = require('path');

const pages = [
    { file: "dashboard.html", title: "Dashboard - EventX", icon: "fa-table-columns", label: "Dashboard" },
    { file: "create-event.html", title: "Create Event - EventX", icon: "fa-calendar-plus", label: "Create Event" },
    { file: "manage-events.html", title: "Manage Events - EventX", icon: "fa-list-check", label: "Manage Events" },
    { file: "participants.html", title: "Participants - EventX", icon: "fa-users", label: "Participants" },
    { file: "registrations.html", title: "Registrations - EventX", icon: "fa-clipboard-user", label: "Registrations" },
    { file: "attendance.html", title: "Attendance - EventX", icon: "fa-user-check", label: "Attendance" },
    { file: "venues.html", title: "Venues - EventX", icon: "fa-map-location-dot", label: "Venues" },
    { file: "event-details.html", title: "Event Details - EventX", icon: "fa-circle-info", label: "Event Details" },
    { file: "reports.html", title: "Reports - EventX", icon: "fa-chart-pie", label: "Reports" },
];

function generateSidebar(activeFile) {
    let links = "";
    for (const p of pages) {
        const activeClass = p.file === activeFile 
            ? "bg-indigo-600/20 text-indigo-400 border-r-4 border-indigo-500" 
            : "text-slate-300 hover:bg-slate-800 hover:text-white";
        
        links += `
                <li>
                    <a href="${p.file}" class="flex items-center gap-3 px-6 py-3 ${activeClass} transition-colors">
                        <i class="fa-solid ${p.icon} w-5 text-center"></i>
                        <span class="font-medium">${p.label}</span>
                    </a>
                </li>`;
    }
                
    links += `
                <li class="mt-auto pt-6 border-t border-slate-800">
                    <a href="index.html" class="flex items-center gap-3 px-6 py-3 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors">
                        <i class="fa-solid fa-right-from-bracket w-5 text-center"></i>
                        <span class="font-medium">Logout</span>
                    </a>
                </li>`;
    
    return `
        <!-- Sidebar -->
        <aside class="w-64 bg-slate-900 text-white min-h-screen flex flex-col fixed left-0 top-0 z-20 shadow-xl transition-transform duration-300" id="sidebar">
            <div class="h-16 flex items-center justify-center border-b border-slate-800 px-6">
                <a href="dashboard.html" class="flex items-center gap-2 group">
                    <div class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <i class="fa-solid fa-calendar-check text-white text-sm"></i>
                    </div>
                    <span class="text-xl font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors">EventX</span>
                </a>
            </div>
            <nav class="flex-1 py-6 flex flex-col h-full overflow-y-auto">
                <ul class="space-y-1 flex-1 flex flex-col">
                    ${links}
                </ul>
            </nav>
        </aside>
    `;
}

function generateLayout(title, activeFile, content) {
    const sidebar = generateSidebar(activeFile);
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <!-- Chart.js for Reports page -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <link rel="stylesheet" href="assets/css/style.css">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#4f46e5',
                        secondary: '#f8fafc',
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-slate-50 min-h-screen text-slate-800">

    <div class="flex">
        ${sidebar}
        
        <!-- Main Content -->
        <div class="flex-1 lg:ml-64 min-h-screen flex flex-col transition-all duration-300" id="main-content">
            <!-- Top Navbar -->
            <header class="h-16 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-4 lg:px-8 sticky top-0 z-10 transition-all">
                <div class="flex items-center gap-4">
                    <button class="lg:hidden text-slate-500 hover:text-indigo-600 transition-colors" id="sidebarToggle">
                        <i class="fa-solid fa-bars text-xl"></i>
                    </button>
                    <h2 class="text-xl font-semibold text-slate-800 hidden sm:block">EventX System</h2>
                </div>
                
                <div class="flex items-center gap-4 lg:gap-6">
                    <button class="relative text-slate-400 hover:text-indigo-600 transition-colors">
                        <i class="fa-regular fa-bell text-xl"></i>
                        <span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 flex flex-col justify-center items-center text-[10px] text-white font-bold border-2 border-white">3</span>
                    </button>
                    
                    <div class="flex items-center gap-3 pl-4 lg:pl-6 border-l border-slate-200 cursor-pointer group">
                        <div class="text-right hidden sm:block">
                            <p class="text-sm font-semibold text-slate-700 group-hover:text-indigo-600 transition-colors">Admin User</p>
                            <p class="text-xs text-slate-500">admin@eventx.com</p>
                        </div>
                        <div class="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold shadow-sm group-hover:shadow transition-all group-hover:scale-105">
                            AU
                        </div>
                        <i class="fa-solid fa-chevron-down text-xs text-slate-400 group-hover:text-indigo-500 transition-colors hidden sm:block"></i>
                    </div>
                </div>
            </header>

            <!-- Page Content -->
            <main class="flex-1 p-4 lg:p-8">
${content}
            </main>
            
            <!-- Footer -->
            <footer class="bg-white border-t border-slate-200 py-4 px-4 lg:px-8 mt-auto">
                <p class="text-sm text-slate-500 text-center sm:text-left">&copy; 2026 EventX - Event Management System. All rights reserved.</p>
            </footer>
        </div>
    </div>

    <!-- Layout interactions -->
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const sidebar = document.getElementById('sidebar');
            const toggle = document.getElementById('sidebarToggle');
            
            // Initial setup for mobile
            if (window.innerWidth < 1024) {
                sidebar.classList.add('-translate-x-full');
            }
            
            if(toggle && sidebar) {
                toggle.addEventListener('click', () => {
                    sidebar.classList.toggle('-translate-x-full');
                });
            }
            
            // Handle window resize
            window.addEventListener('resize', () => {
                if (window.innerWidth >= 1024) {
                    sidebar.classList.remove('-translate-x-full');
                } else {
                    sidebar.classList.add('-translate-x-full');
                }
            });
        });
    </script>
    <script src="assets/js/main.js"></script>
</body>
</html>`;
}

function scaffold() {
    const pagesContentDir = path.join(__dirname, 'pages_content');
    if (!fs.existsSync(pagesContentDir)) {
        fs.mkdirSync(pagesContentDir);
    }
        
    for (const p of pages) {
        const contentPath = path.join(pagesContentDir, p.file);
        if (!fs.existsSync(contentPath)) {
            const defaultContent = `                <h1 class="text-2xl lg:text-3xl font-bold text-slate-800 mb-6">${p.label}</h1>
                <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 lg:p-8">
                    <p class="text-slate-500">Content for ${p.label} goes here...</p>
                </div>`;
            fs.writeFileSync(contentPath, defaultContent, 'utf8');
        }
    }
}

function build() {
    for (const p of pages) {
        const contentPath = path.join(__dirname, 'pages_content', p.file);
        try {
            const content = fs.readFileSync(contentPath, 'utf8');
            const html = generateLayout(p.title, p.file, content);
            
            const outPath = path.join(__dirname, p.file);
            fs.writeFileSync(outPath, html, 'utf8');
            console.log(`Generated ${p.file}`);
        } catch (e) {
            console.error(`Failed to generate ${p.file}: ${e.message}`);
        }
    }
}

scaffold();
build();
