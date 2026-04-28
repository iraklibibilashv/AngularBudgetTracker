import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  transactions: any[] = [];

  newTransaction = {
    name: '',
    category: 'Food',
    date: '',
    amount: 0,
    type: 'income',
  };
  incomeCategories = ['Salary', 'Freelance', 'Gift', 'Other'];
  expenseCategories = ['Food', 'Fun', 'Bills', 'Transport', 'Other'];

  currentCategories: string[] = [];

  ngOnInit() {
    this.onTypeChange();
    const saved = localStorage.getItem('transactions');
    if (saved) {
      this.transactions = JSON.parse(saved);
    }
  }

  addTransaction() {
    if (!this.newTransaction.amount || !this.newTransaction.date) return;

    this.transactions.push({ ...this.newTransaction });
    localStorage.setItem('transactions', JSON.stringify(this.transactions));

    this.newTransaction = {
      name: '',
      category: 'Food',
      date: '',
      amount: 0,
      type: 'income',
    };
     this.onTypeChange();
  }
  clearTransactions() {
    this.transactions = [];
      localStorage.removeItem('transactions');
  }
  getTotalIncome() {
    return this.transactions
      .filter((tx) => tx.type === 'income')
      .reduce((sum, tx) => sum + Number(tx.amount), 0);
  }

  getTotalExpense() {
    return this.transactions
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + Number(tx.amount), 0);
  }

  getBalance() {
    return this.getTotalIncome() - this.getTotalExpense();
  }
  onTypeChange() {
    if (this.newTransaction.type === 'income') {
      this.currentCategories = this.incomeCategories;
    } else {
      this.currentCategories = this.expenseCategories;
    }
    this.newTransaction.category = this.currentCategories[0];
  }
}
