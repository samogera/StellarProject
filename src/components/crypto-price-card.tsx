
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Image from 'next/image';
import { format } from 'date-fns';

interface PriceData {
    price: number;
    change24h: number;
    marketCap: number;
    volume24h: number;
    sparkline: { time: number; price: number }[];
    logo: string;
}

export default function CryptoPriceCard({ coinId, coinName, symbol }: { coinId: string, coinName: string, symbol: string }) {
    const [data, setData] = useState<PriceData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                // Fetch current market data and logo
                const marketResponse = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`);
                if (!marketResponse.ok) throw new Error(`Failed to fetch market data for ${coinName}`);
                const marketResult = await marketResponse.json();

                // Fetch historical chart data for the last 7 days
                const chartResponse = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=7`);
                if (!chartResponse.ok) throw new Error(`Failed to fetch chart data for ${coinName}`);
                const chartResult = await chartResponse.json();

                setData({
                    price: marketResult.market_data.current_price.usd,
                    change24h: marketResult.market_data.price_change_percentage_24h,
                    marketCap: marketResult.market_data.market_cap.usd,
                    volume24h: marketResult.market_data.total_volume.usd,
                    sparkline: chartResult.prices.map(([time, price]: [number, number]) => ({ time, price })),
                    logo: marketResult.image.small
                });

            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError('An unknown error occurred');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [coinId, coinName]);

    if (loading) {
        return <Skeleton className="h-[250px] w-full" />;
    }

    if (error || !data) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="text-sm font-medium">{coinName} ({symbol.toUpperCase()})</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-destructive">Could not load price data.</p>
                </CardContent>
            </Card>
        );
    }
    
    const isPositiveChange = data.change24h >= 0;

    return (
        <Card>
            <CardHeader className="flex flex-col sm:flex-row items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                     <Image src={data.logo} alt={`${coinName} logo`} width={32} height={32} />
                     <div>
                        <CardTitle className="text-xl">{coinName} Price Chart (7d)</CardTitle>
                        <CardDescription>Live price data from CoinGecko</CardDescription>
                     </div>
                </div>
                 <div className="flex flex-col items-end gap-1">
                    <div className="flex items-baseline gap-2">
                        <div className="text-2xl font-bold">${data.price.toLocaleString()}</div>
                        <div className={`flex items-center text-sm font-semibold ${isPositiveChange ? 'text-green-500' : 'text-red-500'}`}>
                            {isPositiveChange ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" /> }
                            {data.change24h.toFixed(2)}%
                        </div>
                    </div>
                     <p className="text-xs text-muted-foreground">24h Change</p>
                 </div>
            </CardHeader>
            <CardContent>
                <div className="h-[150px] w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data.sparkline}
                            margin={{ top: 5, right: 20, left: -10, bottom: 0 }}
                        >
                             <defs>
                                <linearGradient id={`color-${coinId}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={isPositiveChange ? 'var(--color-primary)' : 'var(--color-destructive)'} stopOpacity={0.4}/>
                                    <stop offset="95%" stopColor={isPositiveChange ? 'var(--color-primary)' : 'var(--color-destructive)'} stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                             <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                             <XAxis 
                                dataKey="time" 
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={(time) => format(new Date(time), 'MMM dd')}
                                minTickGap={80}
                                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                            />
                            <YAxis 
                                domain={['dataMin', 'dataMax']} 
                                axisLine={false}
                                tickLine={false}
                                tickFormatter={(price) => `$${Number(price).toFixed(3)}`}
                                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                                orientation="right"
                            />
                            <Tooltip
                                content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                    const dataPoint = payload[0].payload;
                                    return (
                                    <div className="rounded-lg border bg-background/95 backdrop-blur-sm p-2 shadow-sm">
                                        <div className="grid grid-cols-1 gap-2">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-foreground">
                                                   ${(dataPoint.price as number).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4})}
                                                </span>
                                                <span className="text-xs text-muted-foreground">
                                                    {format(new Date(dataPoint.time), "MMM d, yyyy 'at' h:mm a")}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    )
                                }
                                return null
                                }}
                                cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="price"
                                strokeWidth={2}
                                stroke={isPositiveChange ? 'hsl(var(--primary))' : 'hsl(var(--destructive))'}
                                fill={`url(#color-${coinId})`}
                                dot={false}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
