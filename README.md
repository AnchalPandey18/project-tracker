# 📌 Project Tracker (Kanban Board)

A fully functional task management application built using **React + TypeScript**, featuring Kanban, List, and Timeline views with drag-and-drop functionality.

---

## 🚀 Features

### 📊 Views
- ✅ Kanban Board (Drag & Drop between columns)
- ✅ List View (Table format with actions)
- ✅ Timeline View (Visual progress representation)

---

### 🧩 Task Management
- ➕ Add Task
- ✏️ Edit Task
- ❌ Delete Task
- 🔄 Move tasks across statuses (drag & drop)

---

### 📌 Task Properties
- Title
- Status (Todo, In Progress, Review, Done)
- Priority (Low, Medium, High)
- Due Date

---

### 🔍 Filters & Search
- Instant filtering (no submit button)
- Filter by:
  - Status
  - Priority
- Clear filters option
- (Optional) URL-based filter persistence

---

### 📦 State Management
- React Context + useReducer
- Centralized task management

---

### 💾 Persistence
- LocalStorage used to store tasks
- Data persists after refresh

---

### 🎯 Edge Cases Handled
- Empty Kanban columns show proper UI
- Empty List view shows meaningful message
- Tasks due today → labeled as "Due Today"
- Overdue tasks → show number of overdue days

---

### 🎨 UI/UX
- Built using Tailwind CSS
- Fully responsive (Desktop + Tablet)
- Smooth drag experience
- Proper cursor interactions

---

## 🛠️ Tech Stack

- React
- TypeScript
- Tailwind CSS
- Context API + useReducer

---

## 📁 Project Structure
