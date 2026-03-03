// Mock UPI Transaction Data for Gig Worker Demo

export const mockUserProfile = {
    name: "Rahul Kumar",
    phone: "98XXXXX890",
    accountAge: 18, // months
    primaryIncome: "Swiggy Delivery",
    monthlyAvgIncome: 42500,
    creditScore: 742,
    scoreCategory: "Excellent"
}

export const mockTransactions = [
    // December 2024 - Current Month
    { id: 1, date: "2024-12-10", type: "credit", amount: 1250, category: "income", description: "Swiggy Partner Payout", merchant: "Swiggy" },
    { id: 2, date: "2024-12-09", type: "credit", amount: 980, category: "income", description: "Swiggy Partner Payout", merchant: "Swiggy" },
    { id: 3, date: "2024-12-08", type: "debit", amount: 150, category: "food", description: "Zomato Order", merchant: "Zomato" },
    { id: 4, date: "2024-12-08", type: "credit", amount: 1100, category: "income", description: "Swiggy Partner Payout", merchant: "Swiggy" },
    { id: 5, date: "2024-12-07", type: "debit", amount: 500, category: "fuel", description: "Petrol Pump", merchant: "HP Petrol" },
    { id: 6, date: "2024-12-06", type: "credit", amount: 1350, category: "income", description: "Swiggy Partner Payout", merchant: "Swiggy" },
    { id: 7, date: "2024-12-05", type: "debit", amount: 2000, category: "transfer", description: "UPI Transfer", merchant: "Family" },
    { id: 8, date: "2024-12-04", type: "credit", amount: 890, category: "income", description: "Swiggy Partner Payout", merchant: "Swiggy" },
    { id: 9, date: "2024-12-03", type: "debit", amount: 799, category: "bills", description: "Mobile Recharge", merchant: "Jio" },
    { id: 10, date: "2024-12-02", type: "credit", amount: 1500, category: "income", description: "Zomato Partner Bonus", merchant: "Zomato" },

    // November 2024
    { id: 11, date: "2024-11-30", type: "credit", amount: 45000, category: "income", description: "Monthly Settlement", merchant: "Swiggy" },
    { id: 12, date: "2024-11-28", type: "debit", amount: 850, category: "shopping", description: "Amazon Shopping", merchant: "Amazon" },
    { id: 13, date: "2024-11-25", type: "debit", amount: 3500, category: "bills", description: "Electricity Bill", merchant: "BESCOM" },
    { id: 14, date: "2024-11-20", type: "credit", amount: 2500, category: "income", description: "Uber Trip Earnings", merchant: "Uber" },
    { id: 15, date: "2024-11-15", type: "debit", amount: 12000, category: "rent", description: "Room Rent", merchant: "Landlord" },
    { id: 16, date: "2024-11-10", type: "credit", amount: 38000, category: "income", description: "Swiggy Payout", merchant: "Swiggy" },
    { id: 17, date: "2024-11-05", type: "debit", amount: 1500, category: "transport", description: "Bike Service", merchant: "Hero Service" },

    // October 2024
    { id: 18, date: "2024-10-31", type: "credit", amount: 48000, category: "income", description: "Monthly Settlement", merchant: "Swiggy" },
    { id: 19, date: "2024-10-25", type: "debit", amount: 2200, category: "medical", description: "Medical Bill", merchant: "Apollo Pharmacy" },
    { id: 20, date: "2024-10-20", type: "credit", amount: 5000, category: "income", description: "Festival Bonus", merchant: "Swiggy" },
    { id: 21, date: "2024-10-15", type: "debit", amount: 12000, category: "rent", description: "Room Rent", merchant: "Landlord" },
    { id: 22, date: "2024-10-10", type: "credit", amount: 41000, category: "income", description: "Swiggy Payout", merchant: "Swiggy" },
    { id: 23, date: "2024-10-05", type: "debit", amount: 8000, category: "shopping", description: "Diwali Shopping", merchant: "DMart" },

    // September 2024
    { id: 24, date: "2024-09-30", type: "credit", amount: 43500, category: "income", description: "Monthly Settlement", merchant: "Swiggy" },
    { id: 25, date: "2024-09-25", type: "debit", amount: 3200, category: "bills", description: "Electricity Bill", merchant: "BESCOM" },
    { id: 26, date: "2024-09-15", type: "debit", amount: 12000, category: "rent", description: "Room Rent", merchant: "Landlord" },
    { id: 27, date: "2024-09-10", type: "credit", amount: 39000, category: "income", description: "Swiggy Payout", merchant: "Swiggy" },

    // August 2024
    { id: 28, date: "2024-08-31", type: "credit", amount: 41000, category: "income", description: "Monthly Settlement", merchant: "Swiggy" },
    { id: 29, date: "2024-08-20", type: "debit", amount: 15000, category: "savings", description: "SIP Investment", merchant: "Groww" },
    { id: 30, date: "2024-08-15", type: "debit", amount: 12000, category: "rent", description: "Room Rent", merchant: "Landlord" },

    // July 2024
    { id: 31, date: "2024-07-31", type: "credit", amount: 38500, category: "income", description: "Monthly Settlement", merchant: "Swiggy" },
    { id: 32, date: "2024-07-15", type: "debit", amount: 12000, category: "rent", description: "Room Rent", merchant: "Landlord" },

    // June 2024
    { id: 33, date: "2024-06-30", type: "credit", amount: 44000, category: "income", description: "Monthly Settlement", merchant: "Swiggy" },
    { id: 34, date: "2024-06-15", type: "debit", amount: 12000, category: "rent", description: "Room Rent", merchant: "Landlord" },
]

// Monthly income summary
export const monthlyIncome = [
    { month: "Jun", income: 44000, expenses: 25000 },
    { month: "Jul", income: 38500, expenses: 22000 },
    { month: "Aug", income: 41000, expenses: 35000 },
    { month: "Sep", income: 43500, expenses: 24000 },
    { month: "Oct", income: 48000, expenses: 34000 },
    { month: "Nov", income: 45000, expenses: 28000 },
]

// Spending categories
export const spendingCategories = [
    { name: "Rent", value: 12000, color: "#8B5CF6" },
    { name: "Food", value: 5500, color: "#06B6D4" },
    { name: "Fuel", value: 4000, color: "#F59E0B" },
    { name: "Bills", value: 4500, color: "#10B981" },
    { name: "Shopping", value: 3000, color: "#EF4444" },
    { name: "Others", value: 2000, color: "#64748B" },
]

// Loan offers based on Credit Score
export const loanOffers = [
    {
        id: 1,
        name: "Quick Cash",
        amount: 25000,
        interest: 12,
        tenure: "3 months",
        emi: 8750,
        type: "Emergency",
        highlight: "Instant Approval"
    },
    {
        id: 2,
        name: "Flexi Loan",
        amount: 75000,
        interest: 14,
        tenure: "6 months",
        emi: 13200,
        type: "Personal",
        highlight: "Most Popular"
    },
    {
        id: 3,
        name: "Growth Loan",
        amount: 150000,
        interest: 16,
        tenure: "12 months",
        emi: 13700,
        type: "Business",
        highlight: "Best Value"
    },
    {
        id: 4,
        name: "Premium Loan",
        amount: 250000,
        interest: 18,
        tenure: "24 months",
        emi: 12500,
        type: "Large Expense",
        highlight: "Lowest EMI"
    }
]
