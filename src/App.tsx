import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Target, Award, BookOpen, Zap, BarChart3, PieChart, Trophy, Flame, ArrowUpRight, ArrowDownRight, RefreshCw, Plus, Search, Info, X, ChevronRight, Building2, Globe, Users, Calendar } from 'lucide-react';

const InvestingSimulator = () => {
  // Sample S&P 500 stocks with comprehensive data
  const [sp500Stocks] = useState([
    {
      symbol: 'AAPL', name: 'Apple Inc.', price: 178.50, previousClose: 176.20, open: 177.80, bid: 178.48, ask: 178.52,
      dayLow: 176.50, dayHigh: 179.20, volume: 52487000, avgVolume: 58234000, marketCap: 2780000000000,
      beta: 1.24, pe: 29.45, eps: 6.13, earningsDate: 'Feb 01, 2026', dividend: 0.96, dividendYield: 0.54,
      exDivDate: 'Nov 08, 2025', targetEst: 195.00, yearLow: 164.08, yearHigh: 199.62, change: 2.3,
      sector: 'Technology', industry: 'Consumer Electronics', employees: 164000, founded: '1976',
      description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. The company offers iPhone, Mac, iPad, and Wearables, Home and Accessories.',
      headquarters: 'Cupertino, California', website: 'www.apple.com', volatility: 'Medium'
    },
    {
      symbol: 'MSFT', name: 'Microsoft Corporation', price: 412.80, previousClose: 405.50, open: 409.20, bid: 412.75, ask: 412.85,
      dayLow: 408.30, dayHigh: 414.50, volume: 21456000, avgVolume: 24567000, marketCap: 3070000000000,
      beta: 0.89, pe: 35.67, eps: 11.86, earningsDate: 'Jan 28, 2026', dividend: 3.00, dividendYield: 0.73,
      exDivDate: 'Nov 21, 2025', targetEst: 450.00, yearLow: 362.90, yearHigh: 430.82, change: 1.8,
      sector: 'Technology', industry: 'Software - Infrastructure', employees: 221000, founded: '1975',
      description: 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide. The company offers Windows operating system, Microsoft 365 cloud productivity suite, and Azure cloud platform.',
      headquarters: 'Redmond, Washington', website: 'www.microsoft.com', volatility: 'Medium'
    },
    {
      symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.30, previousClose: 143.00, open: 142.80, bid: 142.28, ask: 142.32,
      dayLow: 141.50, dayHigh: 143.80, volume: 28934000, avgVolume: 31245000, marketCap: 1790000000000,
      beta: 1.05, pe: 26.84, eps: 5.61, earningsDate: 'Feb 06, 2026', dividend: 0.00, dividendYield: 0.00,
      exDivDate: 'N/A', targetEst: 165.00, yearLow: 121.46, yearHigh: 153.78, change: -0.5,
      sector: 'Technology', industry: 'Internet Content & Information', employees: 190234, founded: '1998',
      description: 'Alphabet Inc. provides various products and services worldwide. Its Google Services segment offers products and services, including ads, Android, Chrome, hardware, Google Maps, Google Play, Search, and YouTube.',
      headquarters: 'Mountain View, California', website: 'www.abc.xyz', volatility: 'Medium'
    },
    {
      symbol: 'TSLA', name: 'Tesla, Inc.', price: 248.90, previousClose: 238.80, open: 242.50, bid: 248.85, ask: 248.95,
      dayLow: 241.20, dayHigh: 251.30, volume: 98765000, avgVolume: 105234000, marketCap: 789000000000,
      beta: 2.01, pe: 73.24, eps: 3.62, earningsDate: 'Jan 24, 2026', dividend: 0.00, dividendYield: 0.00,
      exDivDate: 'N/A', targetEst: 310.00, yearLow: 138.80, yearHigh: 299.29, change: 4.2,
      sector: 'Consumer Cyclical', industry: 'Auto Manufacturers', employees: 127855, founded: '2003',
      description: 'Tesla, Inc. designs, develops, manufactures, leases, and sells electric vehicles, and energy generation and storage systems in the United States, China, and internationally.',
      headquarters: 'Austin, Texas', website: 'www.tesla.com', volatility: 'High'
    },
    {
      symbol: 'AMZN', name: 'Amazon.com, Inc.', price: 178.20, previousClose: 176.30, open: 177.00, bid: 178.18, ask: 178.22,
      dayLow: 175.80, dayHigh: 179.40, volume: 45678000, avgVolume: 52341000, marketCap: 1850000000000,
      beta: 1.15, pe: 63.21, eps: 2.90, earningsDate: 'Feb 04, 2026', dividend: 0.00, dividendYield: 0.00,
      exDivDate: 'N/A', targetEst: 205.00, yearLow: 118.35, yearHigh: 186.57, change: 1.1,
      sector: 'Consumer Cyclical', industry: 'Internet Retail', employees: 1541000, founded: '1994',
      description: 'Amazon.com, Inc. engages in the retail sale of consumer products and subscriptions in North America and internationally. The company operates through three segments: North America, International, and Amazon Web Services.',
      headquarters: 'Seattle, Washington', website: 'www.amazon.com', volatility: 'Medium'
    },
    {
      symbol: 'NVDA', name: 'NVIDIA Corporation', price: 875.40, previousClose: 828.30, open: 845.00, bid: 875.30, ask: 875.50,
      dayLow: 842.10, dayHigh: 882.90, volume: 34567000, avgVolume: 41234000, marketCap: 2150000000000,
      beta: 1.68, pe: 71.52, eps: 12.96, earningsDate: 'Feb 21, 2026', dividend: 0.16, dividendYield: 0.02,
      exDivDate: 'Nov 30, 2025', targetEst: 1050.00, yearLow: 391.30, yearHigh: 974.00, change: 5.7,
      sector: 'Technology', industry: 'Semiconductors', employees: 29600, founded: '1993',
      description: 'NVIDIA Corporation provides graphics, and compute and networking solutions in the United States, Taiwan, China, and internationally. The company offers GPUs for gaming, professional visualization, data centers, and automotive markets.',
      headquarters: 'Santa Clara, California', website: 'www.nvidia.com', volatility: 'High'
    },
    {
      symbol: 'JPM', name: 'JPMorgan Chase & Co.', price: 198.50, previousClose: 197.00, open: 197.80, bid: 198.48, ask: 198.52,
      dayLow: 196.90, dayHigh: 199.20, volume: 12345000, avgVolume: 14567000, marketCap: 580000000000,
      beta: 1.08, pe: 11.23, eps: 17.91, earningsDate: 'Jan 17, 2026', dividend: 4.60, dividendYield: 2.32,
      exDivDate: 'Jan 07, 2026', targetEst: 215.00, yearLow: 134.40, yearHigh: 224.10, change: 0.8,
      sector: 'Financial Services', industry: 'Banks - Diversified', employees: 309926, founded: '1799',
      description: 'JPMorgan Chase & Co. operates as a financial services company worldwide. It operates through Consumer & Community Banking, Corporate & Investment Bank, Commercial Banking, and Asset & Wealth Management segments.',
      headquarters: 'New York, New York', website: 'www.jpmorganchase.com', volatility: 'Low'
    },
    {
      symbol: 'V', name: 'Visa Inc.', price: 282.30, previousClose: 279.00, open: 280.50, bid: 282.28, ask: 282.32,
      dayLow: 279.80, dayHigh: 283.90, volume: 8234000, avgVolume: 9456000, marketCap: 580000000000,
      beta: 0.92, pe: 30.45, eps: 9.27, earningsDate: 'Jan 30, 2026', dividend: 2.08, dividendYield: 0.74,
      exDivDate: 'Nov 15, 2025', targetEst: 310.00, yearLow: 233.99, yearHigh: 293.07, change: 1.2,
      sector: 'Financial Services', industry: 'Credit Services', employees: 26500, founded: '1958',
      description: 'Visa Inc. operates as a payments technology company worldwide. The company facilitates digital payments among consumers, merchants, financial institutions, businesses, strategic partners, and government entities.',
      headquarters: 'San Francisco, California', website: 'www.visa.com', volatility: 'Low'
    },
    {
      symbol: 'WMT', name: 'Walmart Inc.', price: 168.90, previousClose: 168.40, open: 168.60, bid: 168.88, ask: 168.92,
      dayLow: 167.50, dayHigh: 169.80, volume: 9876000, avgVolume: 11234000, marketCap: 450000000000,
      beta: 0.51, pe: 31.24, eps: 5.49, earningsDate: 'Feb 18, 2026', dividend: 2.32, dividendYield: 1.37,
      exDivDate: 'Dec 06, 2025', targetEst: 185.00, yearLow: 147.67, yearHigh: 176.17, change: 0.3,
      sector: 'Consumer Defensive', industry: 'Discount Stores', employees: 2100000, founded: '1962',
      description: 'Walmart Inc. engages in the operation of retail, wholesale, and other units worldwide. The company operates through three segments: Walmart U.S., Walmart International, and Sam\'s Club.',
      headquarters: 'Bentonville, Arkansas', website: 'www.walmart.com', volatility: 'Low'
    },
    {
      symbol: 'DIS', name: 'The Walt Disney Company', price: 112.40, previousClose: 113.80, open: 113.20, bid: 112.38, ask: 112.42,
      dayLow: 111.50, dayHigh: 113.90, volume: 15678000, avgVolume: 18234000, marketCap: 205000000000,
      beta: 1.21, pe: 42.68, eps: 2.72, earningsDate: 'Feb 08, 2026', dividend: 0.00, dividendYield: 0.00,
      exDivDate: 'N/A', targetEst: 130.00, yearLow: 83.91, yearHigh: 123.74, change: -1.2,
      sector: 'Communication Services', industry: 'Entertainment', employees: 223000, founded: '1923',
      description: 'The Walt Disney Company operates as an entertainment company worldwide. It operates through three segments: Entertainment, Sports, and Experiences. The company produces and distributes film and television content.',
      headquarters: 'Burbank, California', website: 'www.thewaltdisneycompany.com', volatility: 'Medium'
    },
    {
      symbol: 'NFLX', name: 'Netflix, Inc.', price: 645.80, previousClose: 625.60, open: 632.40, bid: 645.75, ask: 645.85,
      dayLow: 631.20, dayHigh: 651.30, volume: 5678000, avgVolume: 6789000, marketCap: 278000000000,
      beta: 1.33, pe: 44.23, eps: 15.95, earningsDate: 'Jan 23, 2026', dividend: 0.00, dividendYield: 0.00,
      exDivDate: 'N/A', targetEst: 720.00, yearLow: 371.23, yearHigh: 697.49, change: 3.1,
      sector: 'Communication Services', industry: 'Entertainment', employees: 13000, founded: '1997',
      description: 'Netflix, Inc. provides entertainment services. It offers TV series, films, and games across various genres and languages. The company provides members the ability to receive streaming content through internet-connected devices.',
      headquarters: 'Los Gatos, California', website: 'www.netflix.com', volatility: 'High'
    },
    {
      symbol: 'BA', name: 'The Boeing Company', price: 178.60, previousClose: 180.20, open: 179.50, bid: 178.58, ask: 178.62,
      dayLow: 177.30, dayHigh: 180.80, volume: 7890000, avgVolume: 9123000, marketCap: 108000000000,
      beta: 1.72, pe: -15.42, eps: -12.23, earningsDate: 'Jan 31, 2026', dividend: 0.00, dividendYield: 0.00,
      exDivDate: 'N/A', targetEst: 220.00, yearLow: 159.28, yearHigh: 267.54, change: -0.9,
      sector: 'Industrials', industry: 'Aerospace & Defense', employees: 171000, founded: '1916',
      description: 'The Boeing Company designs, develops, manufactures, sells, services, and supports commercial jetliners, military aircraft, satellites, missile defense, human space flight, and launch systems and services worldwide.',
      headquarters: 'Arlington, Virginia', website: 'www.boeing.com', volatility: 'High'
    },
    {
      symbol: 'KO', name: 'The Coca-Cola Company', price: 62.40, previousClose: 62.10, open: 62.20, bid: 62.38, ask: 62.42,
      dayLow: 61.90, dayHigh: 62.80, volume: 15234000, avgVolume: 17890000, marketCap: 270000000000,
      beta: 0.58, pe: 26.15, eps: 2.46, earningsDate: 'Feb 12, 2026', dividend: 1.94, dividendYield: 3.11,
      exDivDate: 'Dec 13, 2025', targetEst: 70.00, yearLow: 55.32, yearHigh: 66.53, change: 0.5,
      sector: 'Consumer Defensive', industry: 'Beverages - Non-Alcoholic', employees: 82500, founded: '1886',
      description: 'The Coca-Cola Company manufactures, markets, and sells various nonalcoholic beverages worldwide. The company provides sparkling soft drinks, water, sports drinks, juice, dairy, plant-based beverages, tea, and coffee.',
      headquarters: 'Atlanta, Georgia', website: 'www.coca-colacompany.com', volatility: 'Low'
    },
    {
      symbol: 'PEP', name: 'PepsiCo, Inc.', price: 168.30, previousClose: 167.50, open: 167.90, bid: 168.28, ask: 168.32,
      dayLow: 167.20, dayHigh: 169.10, volume: 4567000, avgVolume: 5234000, marketCap: 232000000000,
      beta: 0.62, pe: 24.82, eps: 7.03, earningsDate: 'Feb 14, 2026', dividend: 5.06, dividendYield: 3.01,
      exDivDate: 'Dec 06, 2025', targetEst: 185.00, yearLow: 159.48, yearHigh: 183.41, change: 0.5,
      sector: 'Consumer Defensive', industry: 'Beverages - Non-Alcoholic', employees: 318000, founded: '1898',
      description: 'PepsiCo, Inc. manufactures, markets, distributes, and sells various beverages and convenient foods worldwide. The company operates through seven segments including Frito-Lay North America, Quaker Foods North America, and others.',
      headquarters: 'Purchase, New York', website: 'www.pepsico.com', volatility: 'Low'
    },
    {
      symbol: 'COST', name: 'Costco Wholesale Corporation', price: 782.50, previousClose: 778.20, open: 780.00, bid: 782.45, ask: 782.55,
      dayLow: 777.30, dayHigh: 786.90, volume: 2345000, avgVolume: 2789000, marketCap: 347000000000,
      beta: 0.72, pe: 51.45, eps: 15.62, earningsDate: 'Mar 07, 2026', dividend: 5.40, dividendYield: 0.69,
      exDivDate: 'Feb 14, 2026', targetEst: 850.00, yearLow: 503.29, yearHigh: 969.07, change: 0.6,
      sector: 'Consumer Defensive', industry: 'Discount Stores', employees: 304000, founded: '1976',
      description: 'Costco Wholesale Corporation operates membership warehouses in the United States, Canada, Mexico, Japan, Korea, Taiwan, Australia, Spain, France, Iceland, and China. It offers branded and private-label products.',
      headquarters: 'Issaquah, Washington', website: 'www.costco.com', volatility: 'Low'
    },
    {
      symbol: 'META', name: 'Meta Platforms, Inc.', price: 512.30, previousClose: 505.80, open: 508.50, bid: 512.25, ask: 512.35,
      dayLow: 506.20, dayHigh: 516.70, volume: 18765000, avgVolume: 21234000, marketCap: 1300000000000,
      beta: 1.19, pe: 27.84, eps: 19.38, earningsDate: 'Feb 05, 2026', dividend: 2.00, dividendYield: 0.39,
      exDivDate: 'Dec 12, 2025', targetEst: 600.00, yearLow: 279.43, yearHigh: 638.40, change: 1.3,
      sector: 'Technology', industry: 'Internet Content & Information', employees: 86482, founded: '2004',
      description: 'Meta Platforms, Inc. develops products that enable people to connect and share with friends and family through mobile devices, personal computers, virtual reality headsets, and wearables worldwide.',
      headquarters: 'Menlo Park, California', website: 'www.meta.com', volatility: 'High'
    }
  ]);

  // Player state
  const [player, setPlayer] = useState({
    name: 'Investor',
    cash: 100000,
    level: 1,
    xp: 0,
    xpToNext: 1000,
    totalValue: 100000,
    streak: 0,
    tradesCompleted: 0
  });

  const [portfolio, setPortfolio] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [stockDetails, setStockDetails] = useState(null);
  const [tradeAmount, setTradeAmount] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [tradeHistory, setTradeHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('trade');
  const [showStockDetails, setShowStockDetails] = useState(false);

  // Challenges
  const [challenges, setChallenges] = useState([
    {
      id: 1,
      title: 'First Trade',
      description: 'Execute your first buy order',
      reward: 500,
      xpReward: 200,
      completed: false,
      progress: 0,
      target: 1,
      icon: '🎯'
    },
    {
      id: 2,
      title: 'Diversification Novice',
      description: 'Own stocks from 3 different sectors',
      reward: 1000,
      xpReward: 300,
      completed: false,
      progress: 0,
      target: 3,
      icon: '🌐'
    },
    {
      id: 3,
      title: 'Green Streak',
      description: 'Make 3 profitable trades in a row',
      reward: 2000,
      xpReward: 500,
      completed: false,
      progress: 0,
      target: 3,
      icon: '🔥'
    },
    {
      id: 4,
      title: 'Day Trader',
      description: 'Complete 10 trades',
      reward: 3000,
      xpReward: 800,
      completed: false,
      progress: 0,
      target: 10,
      icon: '⚡'
    },
    {
      id: 5,
      title: 'Risk Taker',
      description: 'Invest in a high volatility stock',
      reward: 1500,
      xpReward: 400,
      completed: false,
      progress: 0,
      target: 1,
      icon: '🎲'
    },
    {
      id: 6,
      title: 'Portfolio Builder',
      description: 'Reach a portfolio value of $120,000',
      reward: 5000,
      xpReward: 1000,
      completed: false,
      progress: 0,
      target: 120000,
      icon: '💰'
    }
  ]);

  // Learning modules
  const [learningModules] = useState([
    {
      id: 1,
      title: 'Stock Basics',
      description: 'Learn what stocks are and how they work',
      completed: false,
      lessons: ['What is a stock?', 'How to read stock prices', 'Market orders vs Limit orders']
    },
    {
      id: 2,
      title: 'Portfolio Diversification',
      description: 'Why you shouldn\'t put all eggs in one basket',
      completed: false,
      lessons: ['Sector diversification', 'Risk management', 'Asset allocation']
    },
    {
      id: 3,
      title: 'Technical Analysis 101',
      description: 'Reading charts and identifying trends',
      completed: false,
      lessons: ['Support and resistance', 'Moving averages', 'Volume analysis']
    },
    {
      id: 4,
      title: 'Fundamental Analysis',
      description: 'Evaluating company value and financials',
      completed: false,
      lessons: ['P/E ratios', 'Revenue and earnings', 'Balance sheets']
    }
  ]);

  // Simulate market price changes
  useEffect(() => {
    const interval = setInterval(() => {
      // Update portfolio values based on price changes
      setPortfolio(prev => prev.map(holding => {
        const currentStock = sp500Stocks.find(s => s.symbol === holding.symbol);
        if (!currentStock) return holding;
        
        const priceChange = (Math.random() - 0.5) * 2;
        const newPrice = currentStock.price * (1 + priceChange / 100);
        
        return {
          ...holding,
          currentPrice: newPrice,
          totalValue: newPrice * holding.shares,
          gainLoss: (newPrice - holding.purchasePrice) * holding.shares,
          gainLossPercent: ((newPrice - holding.purchasePrice) / holding.purchasePrice) * 100
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [sp500Stocks]);

  // Calculate total portfolio value
  useEffect(() => {
    const portfolioValue = portfolio.reduce((sum, holding) => sum + holding.totalValue, 0);
    const totalValue = player.cash + portfolioValue;
    setPlayer(prev => ({ ...prev, totalValue }));
    
    updateChallengeProgress(6, totalValue);
  }, [portfolio, player.cash]);

  // View stock details
  const viewStockDetails = (symbol) => {
    const stock = sp500Stocks.find(s => s.symbol === symbol);
    if (stock) {
      setStockDetails(stock);
      setShowStockDetails(true);
    }
  };

  // Buy stock
  const buyStock = () => {
    if (!selectedStock || !tradeAmount || parseFloat(tradeAmount) <= 0) return;

    const shares = parseFloat(tradeAmount);
    const stock = sp500Stocks.find(s => s.symbol === selectedStock);
    const totalCost = stock.price * shares;

    if (totalCost > player.cash) {
      alert('Insufficient funds!');
      return;
    }

    setPlayer(prev => ({ 
      ...prev, 
      cash: prev.cash - totalCost,
      tradesCompleted: prev.tradesCompleted + 1
    }));

    const existingHolding = portfolio.find(p => p.symbol === selectedStock);
    if (existingHolding) {
      setPortfolio(prev => prev.map(p => {
        if (p.symbol === selectedStock) {
          const newShares = p.shares + shares;
          const newAvgPrice = ((p.purchasePrice * p.shares) + (stock.price * shares)) / newShares;
          return {
            ...p,
            shares: newShares,
            purchasePrice: newAvgPrice,
            totalValue: stock.price * newShares,
            gainLoss: (stock.price - newAvgPrice) * newShares,
            gainLossPercent: ((stock.price - newAvgPrice) / newAvgPrice) * 100
          };
        }
        return p;
      }));
    } else {
      setPortfolio(prev => [...prev, {
        symbol: selectedStock,
        name: stock.name,
        shares: shares,
        purchasePrice: stock.price,
        currentPrice: stock.price,
        totalValue: totalCost,
        gainLoss: 0,
        gainLossPercent: 0,
        sector: stock.sector,
        volatility: stock.volatility
      }]);
    }

    setTradeHistory(prev => [{
      type: 'BUY',
      symbol: selectedStock,
      shares: shares,
      price: stock.price,
      total: totalCost,
      timestamp: new Date().toLocaleString()
    }, ...prev].slice(0, 20));

    updateChallengeProgress(1, player.tradesCompleted + 1);
    updateChallengeProgress(4, player.tradesCompleted + 1);
    if (stock.volatility === 'High') {
      updateChallengeProgress(5, 1);
    }
    
    const uniqueSectors = new Set(portfolio.map(p => p.sector));
    uniqueSectors.add(stock.sector);
    updateChallengeProgress(2, uniqueSectors.size);

    gainXP(50);
    setTradeAmount('');
  };

  // Sell stock
  const sellStock = (symbol, shares) => {
    const holding = portfolio.find(p => p.symbol === symbol);
    if (!holding || shares > holding.shares) return;

    const saleValue = holding.currentPrice * shares;
    const profit = (holding.currentPrice - holding.purchasePrice) * shares;

    setPlayer(prev => ({ 
      ...prev, 
      cash: prev.cash + saleValue,
      tradesCompleted: prev.tradesCompleted + 1
    }));

    if (shares === holding.shares) {
      setPortfolio(prev => prev.filter(p => p.symbol !== symbol));
    } else {
      setPortfolio(prev => prev.map(p => {
        if (p.symbol === symbol) {
          const newShares = p.shares - shares;
          return {
            ...p,
            shares: newShares,
            totalValue: p.currentPrice * newShares,
            gainLoss: (p.currentPrice - p.purchasePrice) * newShares,
            gainLossPercent: ((p.currentPrice - p.purchasePrice) / p.purchasePrice) * 100
          };
        }
        return p;
      }));
    }

    setTradeHistory(prev => [{
      type: 'SELL',
      symbol: symbol,
      shares: shares,
      price: holding.currentPrice,
      total: saleValue,
      profit: profit,
      timestamp: new Date().toLocaleString()
    }, ...prev].slice(0, 20));

    if (profit > 0) {
      setPlayer(prev => ({ ...prev, streak: prev.streak + 1 }));
      updateChallengeProgress(3, player.streak + 1);
    } else {
      setPlayer(prev => ({ ...prev, streak: 0 }));
    }

    updateChallengeProgress(4, player.tradesCompleted + 1);
    gainXP(profit > 0 ? 100 : 30);
  };

  // Gain XP and level up
  const gainXP = (amount) => {
    setPlayer(prev => {
      const newXP = prev.xp + amount;
      if (newXP >= prev.xpToNext) {
        return {
          ...prev,
          level: prev.level + 1,
          xp: newXP - prev.xpToNext,
          xpToNext: Math.floor(prev.xpToNext * 1.5)
        };
      }
      return { ...prev, xp: newXP };
    });
  };

  // Update challenge progress
  const updateChallengeProgress = (challengeId, progress) => {
    setChallenges(prev => prev.map(challenge => {
      if (challenge.id === challengeId && !challenge.completed) {
        const newProgress = Math.min(progress, challenge.target);
        const completed = newProgress >= challenge.target;
        
        if (completed && !challenge.completed) {
          setPlayer(p => ({ ...p, cash: p.cash + challenge.reward }));
          gainXP(challenge.xpReward);
        }
        
        return { ...challenge, progress: newProgress, completed };
      }
      return challenge;
    }));
  };

  // Filter stocks by search
  const filteredStocks = sp500Stocks.filter(stock => 
    stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.sector.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPortfolioValue = portfolio.reduce((sum, h) => sum + h.totalValue, 0);
  const totalGainLoss = portfolio.reduce((sum, h) => sum + h.gainLoss, 0);
  const totalGainLossPercent = totalPortfolioValue > 0 ? (totalGainLoss / (totalPortfolioValue - totalGainLoss)) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 p-4 md:p-6">
      {/* Stock Details Modal */}
      {showStockDetails && stockDetails && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-2xl max-w-4xl w-full border-2 border-blue-500/30 my-8">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <h2 className="text-4xl font-bold text-white">{stockDetails.symbol}</h2>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      stockDetails.change >= 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {stockDetails.change >= 0 ? '+' : ''}{stockDetails.change.toFixed(2)}%
                    </span>
                  </div>
                  <p className="text-xl text-slate-300 mb-1">{stockDetails.name}</p>
                  <div className="flex gap-2">
                    <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-sm">{stockDetails.sector}</span>
                    <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-sm">{stockDetails.industry}</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowStockDetails(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Price Info */}
              <div className="bg-slate-800/50 rounded-xl p-6 mb-6">
                <div className="text-5xl font-bold text-white mb-2">
                  ${stockDetails.price.toFixed(2)}
                </div>
                <div className={`text-xl font-semibold ${stockDetails.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {stockDetails.change >= 0 ? '+' : ''}${(stockDetails.price - stockDetails.previousClose).toFixed(2)} ({stockDetails.change >= 0 ? '+' : ''}{stockDetails.change.toFixed(2)}%)
                </div>
              </div>

              {/* Key Statistics */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-4">Key Statistics</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Previous Close</div>
                    <div className="text-lg font-bold text-white">${stockDetails.previousClose.toFixed(2)}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Open</div>
                    <div className="text-lg font-bold text-white">${stockDetails.open.toFixed(2)}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Bid</div>
                    <div className="text-lg font-bold text-white">${stockDetails.bid.toFixed(2)}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Ask</div>
                    <div className="text-lg font-bold text-white">${stockDetails.ask.toFixed(2)}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Day's Range</div>
                    <div className="text-lg font-bold text-white">${stockDetails.dayLow.toFixed(2)} - ${stockDetails.dayHigh.toFixed(2)}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">52 Week Range</div>
                    <div className="text-lg font-bold text-white">${stockDetails.yearLow.toFixed(2)} - ${stockDetails.yearHigh.toFixed(2)}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Volume</div>
                    <div className="text-lg font-bold text-white">{(stockDetails.volume / 1000000).toFixed(2)}M</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Avg. Volume</div>
                    <div className="text-lg font-bold text-white">{(stockDetails.avgVolume / 1000000).toFixed(2)}M</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Market Cap</div>
                    <div className="text-lg font-bold text-white">${(stockDetails.marketCap / 1000000000).toFixed(2)}B</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Beta (5Y)</div>
                    <div className="text-lg font-bold text-white">{stockDetails.beta.toFixed(2)}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">PE Ratio (TTM)</div>
                    <div className="text-lg font-bold text-white">{stockDetails.pe.toFixed(2)}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">EPS (TTM)</div>
                    <div className="text-lg font-bold text-white">${stockDetails.eps.toFixed(2)}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Earnings Date</div>
                    <div className="text-lg font-bold text-white">{stockDetails.earningsDate}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Forward Div & Yield</div>
                    <div className="text-lg font-bold text-white">
                      {stockDetails.dividend > 0 ? `$${stockDetails.dividend.toFixed(2)} (${stockDetails.dividendYield.toFixed(2)}%)` : 'N/A'}
                    </div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">Ex-Dividend Date</div>
                    <div className="text-lg font-bold text-white">{stockDetails.exDivDate}</div>
                  </div>
                  <div className="bg-slate-800/30 rounded-lg p-4">
                    <div className="text-sm text-slate-400 mb-1">1y Target Est</div>
                    <div className="text-lg font-bold text-white">${stockDetails.targetEst.toFixed(2)}</div>
                  </div>
                </div>
              </div>

              {/* Company Overview */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Company Overview</h3>
                <div className="bg-slate-800/30 rounded-xl p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="flex items-start gap-3">
                      <Building2 className="w-6 h-6 text-blue-400 mt-1" />
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Headquarters</div>
                        <div className="text-white font-semibold">{stockDetails.headquarters}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users className="w-6 h-6 text-blue-400 mt-1" />
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Employees</div>
                        <div className="text-white font-semibold">{stockDetails.employees.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="w-6 h-6 text-blue-400 mt-1" />
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Founded</div>
                        <div className="text-white font-semibold">{stockDetails.founded}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Globe className="w-6 h-6 text-blue-400 mt-1" />
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Website</div>
                        <div className="text-blue-400 font-semibold">{stockDetails.website}</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-2">About</div>
                    <p className="text-slate-300 leading-relaxed">{stockDetails.description}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex gap-4">
                <button
                  onClick={() => {
                    setSelectedStock(stockDetails.symbol);
                    setShowStockDetails(false);
                    setActiveTab('trade');
                  }}
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-4 rounded-xl font-bold transition-all transform hover:scale-105"
                >
                  Trade This Stock
                </button>
                <button
                  onClick={() => setShowStockDetails(false)}
                  className="px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">📈 S&P 500 Trading Simulator</h1>
              <p className="text-blue-200">Practice trading with real market data • $100,000 virtual cash</p>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4">
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-4 border border-green-500/50">
                <div className="text-xs text-green-200 mb-1">Portfolio Value</div>
                <div className="text-2xl font-bold text-white">
                  ${player.totalValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
                <div className={`text-sm font-semibold ${totalGainLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {totalGainLoss >= 0 ? '+' : ''}{totalGainLoss.toLocaleString('en-US', { maximumFractionDigits: 0 })} 
                  ({totalGainLossPercent >= 0 ? '+' : ''}{totalGainLossPercent.toFixed(2)}%)
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-500/50">
                <div className="text-xs text-blue-200 mb-1">Cash Available</div>
                <div className="text-2xl font-bold text-white">
                  ${player.cash.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
                <div className="text-sm text-blue-300">
                  Level {player.level} • {player.xp}/{player.xpToNext} XP
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="bg-slate-900/50 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full transition-all duration-500"
                style={{ width: `${(player.xp / player.xpToNext) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('trade')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'trade' 
                ? 'bg-white text-blue-900' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            Trade
          </button>
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'portfolio' 
                ? 'bg-white text-blue-900' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <PieChart className="w-5 h-5" />
            Portfolio
          </button>
          <button
            onClick={() => setActiveTab('challenges')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'challenges' 
                ? 'bg-white text-blue-900' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Trophy className="w-5 h-5" />
            Challenges
            {challenges.filter(c => !c.completed).length > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {challenges.filter(c => !c.completed).length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('learn')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'learn' 
                ? 'bg-white text-blue-900' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            Learn
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'trade' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Stock List */}
            <div className="lg:col-span-2">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                  <h2 className="text-2xl font-bold text-white">S&P 500 Stocks</h2>
                  <div className="relative w-full sm:w-auto">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search stocks, sectors..."
                      className="w-full sm:w-64 bg-slate-900/50 border border-blue-500 rounded-lg pl-10 pr-4 py-2 text-white placeholder-blue-400 focus:outline-none focus:border-blue-300"
                    />
                  </div>
                </div>
                
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {filteredStocks.map(stock => (
                    <div
                      key={stock.symbol}
                      className={`p-4 rounded-xl cursor-pointer transition-all ${
                        selectedStock === stock.symbol
                          ? 'bg-blue-500/30 border-2 border-blue-400'
                          : 'bg-white/5 border border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1" onClick={() => setSelectedStock(stock.symbol)}>
                          <div className="flex items-center gap-3 mb-1">
                            <div className="font-bold text-white text-lg">{stock.symbol}</div>
                            <div className="text-sm text-blue-300">{stock.name}</div>
                          </div>
                          <div className="flex gap-2 text-xs flex-wrap">
                            <span className="bg-slate-900/50 px-2 py-1 rounded text-slate-300">
                              {stock.sector}
                            </span>
                            <span className={`px-2 py-1 rounded ${
                              stock.volatility === 'High' ? 'bg-red-900/50 text-red-300' :
                              stock.volatility === 'Medium' ? 'bg-yellow-900/50 text-yellow-300' :
                              'bg-green-900/50 text-green-300'
                            }`}>
                              {stock.volatility} Risk
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-white mb-1">
                            ${stock.price.toFixed(2)}
                          </div>
                          <div className={`flex items-center gap-1 text-sm font-semibold ${
                            stock.change >= 0 ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {stock.change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                            {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              viewStockDetails(stock.symbol);
                            }}
                            className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1"
                          >
                            <Info className="w-3 h-3" />
                            Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Trade Panel */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-6 border-2 border-green-500/50">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Execute Trade
                </h3>
                
                {selectedStock ? (
                  <div className="space-y-4">
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="text-2xl font-bold text-white mb-1">
                        {sp500Stocks.find(s => s.symbol === selectedStock)?.symbol}
                      </div>
                      <div className="text-sm text-blue-200 mb-2">
                        {sp500Stocks.find(s => s.symbol === selectedStock)?.name}
                      </div>
                      <div className="text-lg text-white font-semibold">
                        ${sp500Stocks.find(s => s.symbol === selectedStock)?.price.toFixed(2)} per share
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-blue-200 mb-2">Number of Shares</label>
                      <input
                        type="number"
                        value={tradeAmount}
                        onChange={(e) => setTradeAmount(e.target.value)}
                        placeholder="Enter shares"
                        className="w-full bg-slate-900/50 border-2 border-blue-500 rounded-lg px-4 py-3 text-white placeholder-blue-400 focus:outline-none focus:border-blue-300"
                      />
                    </div>

                    {tradeAmount && (
                      <div className="bg-white/10 rounded-lg p-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-blue-200">Total Cost:</span>
                          <span className="text-white font-bold">
                            ${(sp500Stocks.find(s => s.symbol === selectedStock)?.price * parseFloat(tradeAmount || 0)).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-blue-200">Cash After:</span>
                          <span className="text-white font-bold">
                            ${(player.cash - (sp500Stocks.find(s => s.symbol === selectedStock)?.price * parseFloat(tradeAmount || 0))).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>
                    )}

                    <button
                      onClick={buyStock}
                      disabled={!tradeAmount || parseFloat(tradeAmount) <= 0 || (sp500Stocks.find(s => s.symbol === selectedStock)?.price * parseFloat(tradeAmount || 0)) > player.cash}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white px-6 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <Plus className="w-6 h-6" />
                      BUY SHARES
                    </button>
                  </div>
                ) : (
                  <div className="text-center text-blue-300 py-8">
                    Select a stock to trade
                  </div>
                )}
              </div>

              {/* Recent Trades */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4">Recent Trades</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {tradeHistory.length === 0 ? (
                    <div className="text-center text-blue-300 py-4 text-sm">
                      No trades yet. Make your first trade!
                    </div>
                  ) : (
                    tradeHistory.map((trade, index) => (
                      <div key={index} className="bg-white/5 rounded-lg p-3">
                        <div className="flex justify-between items-start mb-1">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                              trade.type === 'BUY' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
                            }`}>
                              {trade.type}
                            </span>
                            <span className="text-white font-bold">{trade.symbol}</span>
                          </div>
                          <span className="text-xs text-blue-300">{trade.timestamp}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-blue-200">{trade.shares} shares @ ${trade.price.toFixed(2)}</span>
                          <span className="text-white font-bold">${trade.total.toFixed(2)}</span>
                        </div>
                        {trade.profit !== undefined && (
                          <div className={`text-right text-sm font-semibold ${trade.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {trade.profit >= 0 ? '+' : ''}${trade.profit.toFixed(2)}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h2 className="text-2xl font-bold text-white mb-4">Your Holdings</h2>
                
                {portfolio.length === 0 ? (
                  <div className="text-center text-blue-300 py-12">
                    <div className="text-6xl mb-4">📊</div>
                    <div className="text-xl font-semibold mb-2">No holdings yet</div>
                    <div className="text-sm">Start trading to build your portfolio!</div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {portfolio.map(holding => (
                      <div key={holding.symbol} className="bg-white/5 rounded-xl p-4 border border-white/10">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="text-xl font-bold text-white">{holding.symbol}</div>
                            <div className="text-sm text-blue-300">{holding.name}</div>
                            <div className="flex gap-2 mt-1">
                              <span className="text-xs bg-slate-900/50 px-2 py-1 rounded text-slate-300">
                                {holding.sector}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-white">
                              ${holding.currentPrice.toFixed(2)}
                            </div>
                            <div className={`text-sm font-semibold ${
                              holding.gainLossPercent >= 0 ? 'text-green-400' : 'text-red-400'
                            }`}>
                              {holding.gainLossPercent >= 0 ? '+' : ''}{holding.gainLossPercent.toFixed(2)}%
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-3 text-sm">
                          <div>
                            <div className="text-blue-300">Shares</div>
                            <div className="text-white font-bold">{holding.shares}</div>
                          </div>
                          <div>
                            <div className="text-blue-300">Avg Cost</div>
                            <div className="text-white font-bold">${holding.purchasePrice.toFixed(2)}</div>
                          </div>
                          <div>
                            <div className="text-blue-300">Total Value</div>
                            <div className="text-white font-bold">${holding.totalValue.toFixed(2)}</div>
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <div className={`text-lg font-bold ${
                            holding.gainLoss >= 0 ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {holding.gainLoss >= 0 ? '+' : ''}${holding.gainLoss.toFixed(2)}
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => viewStockDetails(holding.symbol)}
                              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-1"
                            >
                              <Info className="w-4 h-4" />
                              Details
                            </button>
                            <button
                              onClick={() => sellStock(holding.symbol, holding.shares)}
                              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                            >
                              Sell All
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4">Performance</h3>
                <div className="space-y-4">
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-blue-200 mb-1">Total Gain/Loss</div>
                    <div className={`text-3xl font-bold ${totalGainLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {totalGainLoss >= 0 ? '+' : ''}${totalGainLoss.toFixed(2)}
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-blue-200 mb-1">Win Streak</div>
                    <div className="text-3xl font-bold text-orange-400 flex items-center gap-2">
                      <Flame className="w-8 h-8" />
                      {player.streak}
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-blue-200 mb-1">Total Trades</div>
                    <div className="text-3xl font-bold text-blue-400">
                      {player.tradesCompleted}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'challenges' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h2 className="text-2xl font-bold text-white mb-6">Challenges</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {challenges.map(challenge => (
                <div
                  key={challenge.id}
                  className={`rounded-xl p-6 border-2 transition-all ${
                    challenge.completed
                      ? 'bg-green-500/20 border-green-500'
                      : 'bg-white/5 border-white/10'
                  }`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-5xl">{challenge.icon}</div>
                    <div className="flex-1">
                      <div className="text-xl font-bold text-white mb-1">{challenge.title}</div>
                      <div className="text-sm text-blue-200 mb-2">{challenge.description}</div>
                      <div className="flex gap-3 text-sm">
                        <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full font-semibold">
                          ${challenge.reward}
                        </span>
                        <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full font-semibold">
                          {challenge.xpReward} XP
                        </span>
                      </div>
                    </div>
                    {challenge.completed && (
                      <Award className="w-8 h-8 text-yellow-400" />
                    )}
                  </div>

                  {!challenge.completed && (
                    <div>
                      <div className="flex justify-between text-sm text-blue-200 mb-2">
                        <span>Progress</span>
                        <span>{challenge.progress} / {challenge.target}</span>
                      </div>
                      <div className="bg-slate-900/50 rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-blue-400 to-cyan-500 h-full transition-all duration-500"
                          style={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'learn' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h2 className="text-2xl font-bold text-white mb-6">Learning Center</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {learningModules.map(module => (
                <div key={module.id} className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg p-3">
                      <BookOpen className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xl font-bold text-white mb-1">{module.title}</div>
                      <div className="text-sm text-blue-200">{module.description}</div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    {module.lessons.map((lesson, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-blue-300">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        {lesson}
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-4 py-3 rounded-lg font-semibold transition-all">
                    Start Learning
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl p-6 border-2 border-yellow-500/50">
              <div className="flex items-start gap-4">
                <div className="text-5xl">💡</div>
                <div>
                  <div className="text-xl font-bold text-white mb-2">Pro Tip</div>
                  <div className="text-blue-200">
                    Check out the detailed stock information before trading! Understanding metrics like P/E ratio, Beta, and Market Cap can help you make more informed investment decisions.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvestingSimulator;