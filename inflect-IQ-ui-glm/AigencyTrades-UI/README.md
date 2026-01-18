# 🚀 TradingAgents Web Interface

A modern, user-friendly web interface for the TradingAgents CLI application, making autonomous trading agent management accessible to non-technical users. Perfect for deploying to Vercel and providing a web-based alternative to the command-line interface.

## ✨ About TradingAgents

TradingAgents is an open-source framework for building and deploying autonomous trading agents using large language models. This web interface provides an intuitive way to:

- **Create and manage trading agents** without command-line expertise
- **Monitor portfolio performance** in real-time
- **Execute trades** and **analyze market data** through a clean interface
- **Run backtests** and **view trading history** with visual feedback
- **Control multiple agents** across different exchanges

## 🎯 Features

### 🖥️ Trading Interface
- **Agent Management**: Create, start, stop, and monitor trading agents
- **Real-time Portfolio**: Track portfolio value, asset allocation, and performance
- **Market Data**: Get real-time market data for any trading pair
- **Trade History**: View detailed trade history with profit/loss analysis
- **Multi-Exchange Support**: Manage balances across multiple exchanges
- **Backtesting**: Run strategy backtests with detailed reports

### 🔒 Security
- **Command Filtering**: Prevents execution of dangerous system commands
- **Sandboxed Execution**: Safe command execution environment
- **Input Validation**: Comprehensive validation of all user inputs
- **API Key Protection**: Secure handling of exchange API credentials

### 🎨 User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark Mode**: Terminal-style dark theme for comfortable use
- **Export Functionality**: Download trading reports and portfolio data
- **Copy to Clipboard**: Easy copying of commands and outputs

## 🚀 Quick Start

### Development Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to see your TradingAgents web interface running.

### Prerequisites

Before using this interface, ensure you have:

1. **TradingAgents CLI installed**:
   ```bash
   # Clone the repository
   git clone https://github.com/your-username/TradingAgents.git
   cd TradingAgents
   
   # Install dependencies
   npm install
   
   # Install globally (optional)
   npm link
   ```

2. **Exchange API keys** configured in your TradingAgents setup

3. **Required dependencies**:
   - Node.js 16+
   - Python 3.8+ (for some TradingAgents features)
   - Docker (optional, for containerized deployment)

### Vercel Deployment

1. **Push your code to GitHub**
2. **Connect to Vercel**:
   ```bash
   npm i -g vercel
   vercel
   ```
3. **Configure Environment Variables**:
   - `TRADINGAGENTS_PATH`: Path to TradingAgents installation
   - `EXCHANGE_API_KEYS`: Your exchange API credentials
   - `DEFAULT_WORKING_DIR`: Default working directory

## 🎯 Available Commands

### Agent Management
- `help` - Show comprehensive help and usage examples
- `list-agents` - List all available trading agents
- `create-agent [name]` - Create a new trading agent
- `run-agent [name]` - Start a specific trading agent
- `stop-agent [name]` - Stop a running agent
- `agent-status [name]` - Check agent status and performance

### Trading Operations
- `portfolio` - Show current portfolio and performance metrics
- `balances` - Show account balances across exchanges
- `trades [limit]` - Show recent trading history
- `market-data [symbol]` - Get real-time market data
- `backtest [agent] [config]` - Run strategy backtesting

### System Commands
- `config [show|set]` - Configuration management
- `logs [agent]` - View agent execution logs
- `version` - Show TradingAgents version
- `clear` - Clear terminal screen

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
# TradingAgents Configuration
TRADINGAGENTS_PATH=/path/to/TradingAgents
DEFAULT_WORKING_DIR=/tmp/tradingagents
COMMAND_TIMEOUT=60

# Exchange Configuration (encrypted at rest)
BINANCE_API_KEY=your_binance_api_key
BINANCE_API_SECRET=your_binance_secret
COINBASE_API_KEY=your_coinbase_key
COINBASE_API_SECRET=your_coinbase_secret

# Risk Management
MAX_POSITION_SIZE=0.1
MAX_DAILY_LOSS=0.05
ENABLE_STOP_LOSS=true
```

### Connecting to TradingAgents CLI

The interface automatically detects TradingAgents if it's in your PATH. You can also specify the path in the environment variables.

### Custom Agent Templates

You can create custom agent templates by adding them to the `agents/templates/` directory in your TradingAgents installation.

## 📱 Usage Examples

### Basic Agent Management
1. **Create a new agent**:
   ```
   create-agent my-btc-trader
   ```

2. **Start the agent**:
   ```
   run-agent my-btc-trader
   ```

3. **Check agent status**:
   ```
   agent-status my-btc-trader
   ```

### Portfolio Monitoring
1. **View current portfolio**:
   ```
   portfolio
   ```

2. **Check balances**:
   ```
   balances
   ```

3. **View recent trades**:
   ```
   trades 20
   ```

### Market Analysis
1. **Get market data**:
   ```
   market-data BTC/USD
   ```

2. **Run backtest**:
   ```
   backtest my-btc-trader config/backtest.json
   ```

## 🔒 Security Considerations

### API Key Management
- **Environment Variables**: Store API keys in environment variables
- **Encryption**: Use encryption for sensitive data at rest
- **Rotation**: Regularly rotate your API keys
- **Permissions**: Use API keys with minimal required permissions

### Risk Management
- **Position Limits**: Set maximum position sizes
- **Stop Loss**: Implement automatic stop-loss mechanisms
- **Daily Limits**: Set maximum daily loss limits
- **Paper Trading**: Test strategies with paper trading first

### Production Deployment
1. **Use HTTPS**: Always deploy with SSL/TLS
2. **Authentication**: Add user authentication (NextAuth.js is included)
3. **Rate Limiting**: Implement rate limiting for API endpoints
4. **Monitoring**: Set up monitoring and alerting
5. **Backups**: Regular backup of configuration and trade data

## 🚀 Vercel Deployment

### Automatic Deployment
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect and deploy your Next.js app
3. Configure environment variables in Vercel dashboard

### Manual Deployment
```bash
# Build the project
npm run build

# Deploy to Vercel
vercel --prod
```

### Serverless Functions
The TradingAgents API runs as a serverless function on Vercel, providing:
- Automatic scaling
- Cold start optimization
- Built-in security
- Global CDN distribution

## 🤝 Contributing

1. Fork the TradingAgents repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the TradingAgents documentation
2. Search existing issues on GitHub
3. Join the TradingAgents Discord community
4. Create a new issue with detailed information

## 🔗 Useful Links

- **TradingAgents GitHub**: https://github.com/your-username/TradingAgents
- **Documentation**: https://tradingagents.readthedocs.io
- **Discord Community**: https://discord.gg/tradingagents
- **Vercel Docs**: https://vercel.com/docs

---

Built with ❤️ for making algorithmic trading accessible to everyone. Perfect for Vercel deployment! 🚀📈
