const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Mock TEFAS Database
let funds = [
  // Yabancı Hisse Senedi Fonları
  { id: '1', code: 'AFT', name: 'Ak Portföy Yeni Teknolojiler Yabancı Hisse Senedi Fonu', type: 'Yabancı Hisse', price: 1.4523, dailyReturn: 1.25 },
  { id: '2', code: 'YAY', name: 'Yapı Kredi Portföy Yabancı Teknoloji Sektörü Hisse Senedi Fonu', type: 'Yabancı Hisse', price: 2.1034, dailyReturn: 0.85 },
  { id: '3', code: 'AFA', name: 'Ak Portföy Amerika Yabancı Hisse Senedi Fonu', type: 'Yabancı Hisse', price: 0.9845, dailyReturn: -0.45 },
  { id: '4', code: 'IPJ', name: 'İş Portföy Elektrikli Araçlar Karma Fon', type: 'Yabancı Hisse', price: 5.6710, dailyReturn: 2.10 },
  { id: '5', code: 'TFF', name: 'TEB Portföy Amerika Teknoloji Yabancı Hisse Senedi Fonu', type: 'Yabancı Hisse', price: 3.1415, dailyReturn: 1.15 },
  
  // Yerli Hisse Senedi Fonları
  { id: '6', code: 'MAC', name: 'Marmara Capital Portföy Hisse Senedi Fonu', type: 'Yerli Hisse', price: 12.4560, dailyReturn: 1.85 },
  { id: '7', code: 'NNF', name: 'Hedef Portföy Birinci Hisse Senedi Fonu', type: 'Yerli Hisse', price: 8.7650, dailyReturn: 2.45 },
  { id: '8', code: 'TKF', name: 'Tacirler Portföy Hisse Senedi Fonu', type: 'Yerli Hisse', price: 24.5670, dailyReturn: 0.95 },
  { id: '9', code: 'YAS', name: 'Yapı Kredi Portföy Koç Holding İştirakleri Hisse Senedi Fonu', type: 'Yerli Hisse', price: 15.2340, dailyReturn: 1.10 },
  { id: '10', code: 'IIH', name: 'İstanbul Portföy İkinci Hisse Senedi Fonu', type: 'Yerli Hisse', price: 6.7890, dailyReturn: -1.20 },
  { id: '11', code: 'TI3', name: 'İş Portföy BIST Banka Endeksi Hisse Senedi Fonu', type: 'Yerli Hisse', price: 4.5670, dailyReturn: 3.25 },
  { id: '12', code: 'TCD', name: 'Tacirler Portföy Değişken Fon', type: 'Değişken', price: 32.1450, dailyReturn: 0.75 },

  // Katılım Fonları
  { id: '13', code: 'KUB', name: 'Kuveyt Türk Portföy Birinci Katılım Fonu', type: 'Katılım', price: 2.3450, dailyReturn: 0.45 },
  { id: '14', code: 'MPS', name: 'Mükafat Portföy Katılım Hisse Senedi Fonu', type: 'Katılım', price: 5.6780, dailyReturn: 1.35 },
  { id: '15', code: 'RBH', name: 'Albaraka Portföy Katılım Hisse Senedi Fonu', type: 'Katılım', price: 1.2340, dailyReturn: -0.25 },

  // Emtia / Kıymetli Maden Fonları
  { id: '16', code: 'KVT', name: 'Kuveyt Türk Portföy Altın Katılım Fonu', type: 'Kıymetli Maden', price: 0.4560, dailyReturn: 0.15 },
  { id: '17', code: 'TTA', name: 'İş Portföy Altın Fonu', type: 'Kıymetli Maden', price: 0.7890, dailyReturn: 0.20 },
  { id: '18', code: 'OTJ', name: 'Oyak Portföy Altın Katılım Fonu', type: 'Kıymetli Maden', price: 0.1230, dailyReturn: 0.18 },
  { id: '19', code: 'KZG', name: 'Kuveyt Türk Portföy Gümüş Fonu', type: 'Kıymetli Maden', price: 0.5670, dailyReturn: -1.50 },
  
  // Borçlanma Araçları Fonları
  { id: '20', code: 'TIV', name: 'İş Portföy Kısa Vadeli Borçlanma Araçları Fonu', type: 'Borçlanma', price: 1.0560, dailyReturn: 0.10 },
  { id: '21', code: 'PPZ', name: 'Azimut Portföy Para Piyasası Fonu', type: 'Para Piyasası', price: 2.3450, dailyReturn: 0.12 },
  { id: '22', code: 'NVB', name: 'Neo Portföy Birinci Para Piyasası Fonu', type: 'Para Piyasası', price: 1.5670, dailyReturn: 0.11 },

  // Değişken / Karma Fonlar
  { id: '23', code: 'IPB', name: 'İstanbul Portföy Birinci Değişken Fon', type: 'Değişken', price: 8.9010, dailyReturn: 1.45 },
  { id: '24', code: 'SUA', name: 'Strateji Portföy Birinci Değişken Fon', type: 'Değişken', price: 10.2340, dailyReturn: -0.80 },
  { id: '25', code: 'ZPE', name: 'Ziraat Portföy Katılım Değişken Fon', type: 'Değişken', price: 4.5670, dailyReturn: 0.65 },
  { id: '26', code: 'NRC', name: 'Neo Portföy Birinci Değişken Fon', type: 'Değişken', price: 5.6780, dailyReturn: 2.15 },
  { id: '27', code: 'OPH', name: 'Osmanlı Portföy Birinci Hisse Senedi Fonu', type: 'Yerli Hisse', price: 18.9010, dailyReturn: 1.75 },
  { id: '28', code: 'YHZ', name: 'Yapı Kredi Portföy Birinci Hisse Senedi Fonu', type: 'Yerli Hisse', price: 11.2340, dailyReturn: 1.05 },
  { id: '29', code: 'IJT', name: 'İş Portföy Çocuk Fonu', type: 'Değişken', price: 3.4560, dailyReturn: 0.55 },
  { id: '30', code: 'GMR', name: 'Garanti Portföy İkinci Değişken Fon', type: 'Değişken', price: 7.8900, dailyReturn: 0.90 }
];

// Helper to simulate live market movements (+/- 2%)
const fluctuatePrices = () => {
    funds = funds.map(fund => {
        const fluctuation = 1 + (Math.random() * 0.04 - 0.02); // Between -2% and +2%
        const newPrice = Number((fund.price * fluctuation).toFixed(4));
        const newReturn = Number((fund.dailyReturn + (Math.random() * 0.5 - 0.25)).toFixed(2));
        return {
            ...fund,
            price: newPrice,
            dailyReturn: newReturn
        };
    });
};

// GET all funds
app.get('/api/funds', (req, res) => {
  fluctuatePrices(); // Simulate live updates
  // Artificial delay to simulate network latency
  setTimeout(() => {
    res.json({
        success: true,
        timestamp: new Date().toISOString(),
        data: funds
    });
  }, 800);
});

// GET single fund by code
app.get('/api/funds/:code', (req, res) => {
  const code = req.params.code.toUpperCase();
  const fund = funds.find(f => f.code === code);
  
  if (!fund) {
    return res.status(404).json({ success: false, message: 'Fund not found' });
  }

  // Fluctuate just this one slightly
  const fluctuation = 1 + (Math.random() * 0.04 - 0.02);
  fund.price = Number((fund.price * fluctuation).toFixed(4));
  
  setTimeout(() => {
      res.json({
        success: true,
        data: fund
      });
  }, 300);
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'TEFAS Proxy is running' });
});

app.listen(PORT, () => {
  console.log(`TEFAS Proxy Server is running on http://localhost:${PORT}`);
  console.log(`Endpoints:`);
  console.log(`- GET /api/funds`);
  console.log(`- GET /api/funds/AFT`);
});
