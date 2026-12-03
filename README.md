# 🌿 DayBloom – Daily Progress Tracker

**Grow a Little Every Day.** A beautiful personal productivity tracker that helps you plan your day, manage daily activities, track progress, and celebrate small achievements.


## 📖 About the Project

DayBloom is a personal daily progress tracker designed to help people build consistent habits, organize their daily activities, and understand how they spend their time.

Instead of simply creating a to-do list, DayBloom allows users to plan activities, monitor completion, record achievements, reflect on their day, and review their weekly progress.

The project follows a **Botanical Calm – Matcha Garden × Buttercream** design concept, creating a peaceful and distraction-free planning experience.

### ✨ Key Features

- **🔐 User Authentication:** Sign up, sign in, and manage your session.
- **📅 Daily Planning:** Create, edit, delete, and organize daily activities.
- **⏰ Daily Timeline:** View planned activities according to time slots.
- **📊 Progress Tracking:** Monitor daily completion percentages and weekly progress.
- **🏆 Achievement Journal:** Record accomplishments and celebrate milestones.
- **📝 Daily Reflection:** Write about what you learned, achieved, and improved.
- **📈 Weekly Insights:** Review productive days and activity patterns.
- **⚙️ Settings:** Customize preferences and manage personal data.
- **💾 Data Persistence:** Save personal data using browser LocalStorage.
- **📱 Responsive Design:** Use the application across desktop, tablet, and mobile devices.

### 📸 Screenshots / Demo

Add your actual application screenshots to the `screenshots` folder in your repository.

| Landing Page | Dashboard |
|---|---|
| ![Landing Page](screenshots/landing-page.png) | ![Dashboard](screenshots/dashboard.png) |

| Daily Planner | Progress Tracking |
|---|---|
| ![Daily Planner](screenshots/my-day.png) | ![Progress](screenshots/progress.png) |

| Achievements | Settings |
|---|---|
| ![Achievements](screenshots/achievements.png) | ![Settings](screenshots/settings.png) |

---

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript (ES6+)
- Tailwind CSS
- React Router DOM

### State Management
- Zustand

### UI & Icons
- Lucide React
- Custom reusable components

### Data Storage
- Browser LocalStorage

### Testing
- Vitest
- React Testing Library

### Development Tools
- Git
- GitHub
- VS Code
- Vite
- npm

---

## 🎨 Design System

**Theme:** Botanical Calm – Matcha Garden × Buttercream

| Color | Hex Code | Usage |
|---|---|---|
| Forest Matcha | `#526B52` | Sidebar and primary buttons |
| Sage Leaf | `#A8B99A` | Progress indicators |
| Pistachio | `#DCE5CF` | Completed activities |
| Buttercream | `#FFF8E9` | Main background |
| Apricot | `#E9B98E` | In-progress activities |
| Terracotta | `#C77E65` | Achievements |
| Deep Olive | `#333D32` | Main text |
| Oat Milk | `#E8D9C5` | Borders |

**Typography:**
- Headings: Nunito
- Body: Inter

---

## 📂 Project Structure

```text
daybloom/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   ├── navigation/
│   │   └── dashboard/
│   ├── features/
│   │   └── auth/
│   ├── layouts/
│   ├── pages/
│   ├── store/
│   ├── services/
│   ├── hooks/
│   ├── utils/
│   ├── constants/
│   ├── data/
│   ├── routes/
│   ├── tests/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── screenshots/
├── package.json
├── vite.config.js
└── README.md
```

*The structure above represents the planned organization; adjust it to match your final project files.*

---

## 💾 Data Storage

DayBloom uses browser LocalStorage to maintain user data across page refreshes.

- User account and session information.
- Daily activities and their statuses.
- Daily progress records.
- Achievements and reflections.
- Application preferences.

**Note:** This is a frontend-only project. Authentication using LocalStorage is intended for demonstration and learning, not production-grade security. Clearing browser storage may remove locally saved data.






**Project Link:** (https://github.com/YOUR_USERNAME/daybloom)

---

<p align="center">
  🌿 <strong>DayBloom – Grow a Little Every Day.</strong> 🌿
</p>
