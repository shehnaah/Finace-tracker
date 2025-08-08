# FinanceTracker - Personal Finance Management Application

A modern, responsive web application built with React for managing personal income and expenses effectively. This application provides a comprehensive solution for tracking financial transactions, visualizing spending patterns, and maintaining financial records.

## 🚀 Features

### User Authentication
- **User Registration**: Create new accounts with name, email, and password
- **User Login**: Secure authentication using locally stored credentials
- **Local Storage**: User data and credentials stored securely in browser's local storage
- **Session Management**: Automatic login persistence and logout functionality

### Transaction Management
- **Add Transactions**: Record income and expenses with detailed information
- **Transaction Fields**:
  - Amount (numeric validation)
  - Type (Income/Expense dropdown)
  - Category (predefined lists for income and expenses)
  - Date (date picker)
  - Description/Notes (optional text area)
- **Edit Transactions**: Modify existing transaction details
- **Delete Transactions**: Remove unwanted transactions with confirmation
- **Form Validation**: Comprehensive validation for all required fields

### Transaction History & Filtering
- **Complete Transaction List**: View all transactions in a sortable table
- **Advanced Filtering**:
  - Filter by transaction type (Income/Expense)
  - Filter by category
  - Search by description, category, or amount
  - Date range filtering
- **Sorting Options**: Sort by amount, date, or category (ascending/descending)
- **Real-time Summary**: Display filtered totals for income, expenses, and net balance

### Dashboard & Analytics
- **Financial Summary Cards**:
  - Total Income
  - Total Expenses
  - Current Balance
  - Average Income per month
  - Average Expenses per month
- **Interactive Charts**:
  - Monthly Overview (Bar Chart) - Income vs Expenses over time
  - Expense Categories (Pie Chart) - Breakdown by spending categories
- **Recent Transactions**: Quick view of latest 5 transactions
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.1.0
- **Routing**: React Router DOM 6.28.0
- **Charts**: Recharts 2.12.7
- **Icons**: Lucide React 0.468.0
- **Build Tool**: Vite 7.0.4
- **Styling**: Custom CSS with modern design principles
- **State Management**: React Hooks (useState, useEffect)
- **Data Storage**: Browser Local Storage

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)

## 🚀 Installation & Setup

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd front-end
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

## 📱 Usage Guide

### Getting Started
1. **Register a new account** or **login** with existing credentials
2. **Navigate to Dashboard** to view your financial overview
3. **Add your first transaction** using the "Add Transaction" button

### Adding Transactions
1. Click "Add Transaction" from any page
2. Fill in the required fields:
   - **Amount**: Enter the transaction amount
   - **Type**: Select Income or Expense
   - **Category**: Choose from predefined categories
   - **Date**: Select the transaction date
   - **Description**: Add optional notes
3. Click "Save Transaction"

### Managing Transactions
- **View All**: Navigate to "Transactions" to see all records
- **Filter**: Use the filter panel to find specific transactions
- **Sort**: Click column headers to sort by different criteria
- **Edit**: Click the edit icon to modify a transaction
- **Delete**: Click the delete icon to remove a transaction

### Dashboard Features
- **Summary Cards**: Quick overview of your financial status
- **Charts**: Visual representation of your spending patterns
- **Recent Activity**: Latest transactions for quick reference

## 🎨 Design Features

- **Modern UI/UX**: Clean, intuitive interface with smooth animations
- **Responsive Design**: Optimized for all device sizes
- **Color-coded Elements**: Green for income, red for expenses
- **Interactive Elements**: Hover effects and smooth transitions
- **Accessibility**: Proper contrast ratios and keyboard navigation

## 📊 Data Categories

### Income Categories
- Salary
- Freelance
- Investment
- Business
- Gift
- Misc

### Expense Categories
- Food
- Transport
- Bills
- Rent
- Entertainment
- Shopping
- Healthcare
- Education
- Misc

## 🔒 Data Security

- **Local Storage**: All data is stored locally in the browser
- **No External Servers**: No data is transmitted to external services
- **User Privacy**: Complete control over personal financial data
- **Session Management**: Secure login/logout functionality

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Auth.css
│   ├── dashboard/
│   │   ├── Dashboard.jsx
│   │   └── Dashboard.css
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   └── transactions/
│       ├── TransactionForm.jsx
│       ├── TransactionHistory.jsx
│       ├── TransactionForm.css
│       └── TransactionHistory.css
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## 🎯 Key Features Implementation

### State Management
- Uses React Hooks for local state management
- Context API could be implemented for global state if needed
- Local Storage for data persistence

### Routing
- Protected routes for authenticated users
- Automatic redirects based on authentication status
- Clean URL structure

### Data Validation
- Client-side form validation
- Real-time error feedback
- Required field enforcement

### Performance
- Optimized re-renders with proper dependency arrays
- Efficient data filtering and sorting
- Responsive image and component loading

## 🔮 Future Enhancements

- **Export Functionality**: Export transactions to CSV/PDF
- **Budget Planning**: Set and track monthly budgets
- **Recurring Transactions**: Automate regular income/expenses
- **Multiple Accounts**: Support for multiple financial accounts
- **Data Backup**: Cloud storage integration
- **Advanced Analytics**: More detailed financial insights
- **Mobile App**: React Native version

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

This Personal Finance Tracker was developed as a web assignment showcasing modern React development practices, responsive design, and comprehensive financial management features.

---

**Note**: This application stores all data locally in your browser. Make sure to backup important financial data regularly.
