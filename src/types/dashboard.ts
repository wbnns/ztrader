export interface Position {
  trade_id: number;
  token: string;
  size_tokens: number;
  entry_price_zora: number;
  current_price_zora: number;
  current_value_usd: number;
  pnl_usd: number;
  pnl_percent: number;
  duration: string;
}

export interface SignalCandidate {
  token: string;
  price_usd: number;
  volume_24h: number;
  holders: number;
  signals: string[];
  signal_count: number;
}

export interface Account {
  usdc_reserve: number;
  in_positions_usdc: number;
  total_capital_usd: number;
  eth_balance: number;
  zora_price: number;
}

export interface Performance {
  total_pnl_usd: number;
  total_pnl_percent: number;
  realized_pnl_usd: number;
  realized_pnl_percent: number;
  unrealized_pnl_usd: number;
  unrealized_pnl_percent: number;
  total_trades: number;
  winning_trades: number;
  losing_trades: number;
  win_rate: number;
  profit_factor: number;
  avg_win: number;
  avg_win_pct: number;
  avg_loss: number;
  avg_loss_pct: number;
}

export interface Risk {
  total_exposure_usd: number;
  exposure_percent: number;
  active_positions: number;
  max_positions: number;
  position_stop_loss_pct: number;
  min_hold_hours: number;
  trailing_stop_distance_pct: number;
  max_hold_hours: number;
  slippage_entry_pct: number;
  slippage_stop_pct: number;
  slippage_manual_pct: number;
}

export interface DashboardData {
  mode: "paper" | "live";
  account: Account;
  performance: Performance;
  risk: Risk;
  positions: Position[];
  candidates: SignalCandidate[];
}
