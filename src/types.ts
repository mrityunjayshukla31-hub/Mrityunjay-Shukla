export interface PromiseItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  isSealed: boolean;
  tag: string;
}

export interface CouponItem {
  id: string;
  title: string;
  benefit: string;
  icon: string;
  code: string;
  isRedeemed: boolean;
  redeemedAt?: string;
  color: string;
}

export interface ReasonItem {
  id: string;
  emoji: string;
  title: string;
  text: string;
}

export interface LoveNote {
  id: string;
  sender: string;
  recipient: string;
  timestamp: string;
  content: string;
}
