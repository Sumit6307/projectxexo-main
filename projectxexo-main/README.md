# FinBoard - Customizable Finance Dashboard

A powerful, modern finance dashboard built with Next.js, featuring drag-and-drop widgets, real-time data integration, and beautiful analytics.

## 🚀 Features

### Core Functionality
- **Drag & Drop Interface**: Intuitive widget management with react-grid-layout
- **Dynamic Widget Types**: Cards, Charts, Tables, Metrics, Lists, and Gauges
- **Real-time Data**: WebSocket support and configurable refresh intervals
- **Flexible API Integration**: Connect to any REST API with custom field mapping
- **Persistent Storage**: Dashboard configurations saved locally with Zustand
- **Undo/Redo System**: Full history management for widget operations

### Widget Types
1. **Card Widgets** - Display key metrics with trend indicators
2. **Chart Widgets** - Interactive charts (Line, Bar, Area, Pie, Scatter)
3. **Table Widgets** - Sortable, filterable data tables with pagination
4. **Metric Widgets** - Multi-metric displays with progress tracking
5. **List Widgets** - Organized data lists with categories and search
6. **Gauge Widgets** - Circular progress indicators with thresholds

### Advanced Features
- **Theme System**: Light/Dark mode with custom color schemes
- **Responsive Design**: Mobile-optimized with breakpoint management
- **Export/Import**: Dashboard templates and JSON export
- **Error Handling**: Graceful error states and retry mechanisms
- **Rate Limiting**: Built-in API rate limiting and caching
- **Field Mapping**: JSONPath-based data extraction from APIs

## 🛠 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand with persistence
- **Animation**: Framer Motion
- **Charts**: Recharts
- **Drag & Drop**: React Grid Layout
- **Icons**: Lucide React

## 🏗 Architecture

### Project Structure
```
src/
├── app/                    # Next.js app router
├── components/            
│   ├── dashboard/         # Dashboard-specific components
│   ├── layout/           # Layout components
│   ├── ui/               # Reusable UI components
│   └── widgets/          # Widget implementations
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── stores/               # Zustand state stores
├── types/                # TypeScript type definitions
└── utils/                # Helper utilities
```

### State Management
The application uses Zustand for state management with two main stores:

1. **Dashboard Store** (`dashboard-store.ts`)
   - Widget management (CRUD operations)
   - Layout state (drag, resize, selection)
   - History management (undo/redo)
   - UI state (sidebar, panels, preview mode)

2. **API Store** (`api-store.ts`)
   - API connection management
   - Data caching with TTL
   - Rate limiting
   - WebSocket subscriptions

### Widget System
Each widget type is implemented as a separate component with:
- **Consistent Interface**: All widgets receive `widget` and `data` props
- **Configuration System**: Flexible config object for customization
- **Error Boundaries**: Graceful error handling per widget
- **Loading States**: Built-in loading and empty state handling

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern browser with ES2020+ support

### Installation

1. **Clone and install dependencies**:
```bash
git clone <repository-url>
cd finboard
npm install
```

2. **Start development server**:
```bash
npm run dev
```

3. **Open in browser**:
Navigate to `http://localhost:3000`

### Quick Start

1. **Create Your First Dashboard**:
   - Click "Create Dashboard" on the welcome screen
   - Start with a blank dashboard or try the demo

2. **Add Widgets**:
   - Click the "+" button in the sidebar
   - Choose from 6 widget types
   - Configure data sources and appearance

3. **Connect APIs**:
   - Go to API Connections in the sidebar
   - Add your financial data APIs
   - Map JSON fields to widget properties

4. **Customize Layout**:
   - Drag widgets to reposition
   - Resize using corner handles
   - Use undo/redo for easy experimentation

## 📊 Widget Configuration

### Card Widget
```typescript
{
  type: 'card',
  config: {
    valueField: 'price',
    labelField: 'symbol',
    format: 'currency',
    iconName: 'dollar-sign',
    trend: true
  }
}
```

### Chart Widget
```typescript
{
  type: 'chart',
  config: {
    chartType: 'line',
    xAxis: 'date',
    yAxis: 'price',
    colorScheme: ['#3b82f6', '#ef4444']
  }
}
```

### Table Widget
```typescript
{
  type: 'table',
  config: {
    columns: [
      { key: 'symbol', label: 'Symbol', sortable: true },
      { key: 'price', label: 'Price', format: 'currency' }
    ],
    sortable: true,
    pagination: true
  }
}
```

## 🔌 API Integration

### Basic API Connection
```typescript
{
  name: 'Stock API',
  url: 'https://api.example.com/stocks',
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN'
  },
  fieldMapping: {
    dataPath: 'data.stocks',
    fields: {
      'symbol': 'ticker',
      'price': 'currentPrice',
      'change': 'dailyChange'
    }
  }
}
```

### Advanced Features
- **Rate Limiting**: Automatic request throttling
- **Caching**: Configurable TTL for API responses
- **Error Handling**: Retry logic and fallback states
- **Real-time**: WebSocket support for live data

## 🎨 Theming

### Custom Themes
```typescript
{
  mode: 'dark',
  primaryColor: '#3b82f6',
  backgroundColor: '#1f2937',
  cardBackground: '#374151',
  textColor: '#f9fafb',
  borderColor: '#4b5563'
}
```

### Responsive Design
- Automatic grid adjustment for mobile
- Touch-friendly drag and drop
- Optimized widget sizing
- Adaptive typography

## 🔧 Performance

### Optimization Features
- **Code Splitting**: Lazy-loaded widget components
- **Memoization**: React.memo for expensive renders
- **Virtual Scrolling**: For large data tables
- **Debounced APIs**: Reduced API call frequency
- **Efficient Updates**: Minimal re-renders with Zustand

### Best Practices
- Use appropriate refresh intervals (>30s for most APIs)
- Implement proper error boundaries
- Cache frequently accessed data
- Optimize bundle size with tree shaking

## 📱 Mobile Support

### Touch Interactions
- Touch-friendly drag and drop
- Gesture-based navigation
- Responsive grid layouts
- Mobile-optimized controls

### Progressive Web App
- Offline capability
- Home screen installation
- Push notifications (optional)
- Service worker caching

## 🔒 Security

### Data Protection
- Client-side API key encryption
- CORS-compliant requests
- XSS protection
- Content Security Policy

### Best Practices
- Validate all API responses
- Sanitize user inputs
- Use HTTPS for all connections
- Implement rate limiting

## 📈 Advanced Usage

### Custom Widget Development
```typescript
// Create custom widget type
interface CustomWidgetProps {
  widget: Widget;
  data?: any;
}

const CustomWidget: React.FC<CustomWidgetProps> = ({ widget, data }) => {
  // Your custom widget implementation
  return <div>Custom Widget Content</div>;
};

// Register in WidgetRenderer
```

### API Data Transformation
```typescript
// Transform complex API responses
const transformData = (apiResponse: any) => {
  return apiResponse.results.map((item: any) => ({
    symbol: item.ticker.symbol,
    price: item.market.price,
    change: item.market.change_percent
  }));
};
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.finboard.app](https://docs.finboard.app)
- **Issues**: [GitHub Issues](https://github.com/finboard/finboard/issues)
- **Discussions**: [GitHub Discussions](https://github.com/finboard/finboard/discussions)
- **Discord**: [Community Server](https://discord.gg/finboard)

## 🗺 Roadmap

### Upcoming Features
- [ ] Real-time collaboration
- [ ] Advanced charting options
- [ ] AI-powered insights
- [ ] Mobile app
- [ ] Cloud sync
- [ ] Plugin system
- [ ] Advanced analytics
- [ ] Trading integration

---

**FinBoard** - Built with ❤️ for the finance community
