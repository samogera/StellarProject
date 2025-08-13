
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Image from 'next/image';

interface PriceData {
    price: number;
    change24h: number;
    sparkline: [number, number][];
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
                const response = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=true`);
                if (!response.ok) {
                    throw new Error(`Failed to fetch data for ${coinName}`);
                }
                const result = await response.json();
                
                setData({
                    price: result.market_data.current_price.usd,
                    change24h: result.market_data.price_change_percentage_24h,
                    sparkline: result.market_data.sparkline_7d.price.map((price: number, index: number) => ({ x: index, y: price })),
                    logo: result.image.small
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
        return <Skeleton className="h-[140px] w-full" />;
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
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="flex items-center gap-2">
                    <Image src={data.logo} alt={`${coinName} logo`} width={24} height={24} />
                    <CardTitle className="text-sm font-medium">{coinName}</CardTitle>
                </div>
                <div className="text-xs text-muted-foreground">{symbol.toUpperCase()}</div>
            </CardHeader>
            <CardContent className="space-y-2">
                <div className="flex items-baseline gap-2">
                    <div className="text-2xl font-bold">${data.price.toLocaleString()}</div>
                    <div className={`flex items-center text-xs font-semibold ${isPositiveChange ? 'text-green-500' : 'text-red-500'}`}>
                        {isPositiveChange ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                        {data.change24h.toFixed(2)}%
                    </div>
                </div>
                <div className="h-[50px] w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data.sparkline}
                            margin={{ top: 5, right: 0, left: 0, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient id={`color-${coinId}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={isPositiveChange ? 'var(--color-chart-2)' : 'var(--color-destructive)'} stopOpacity={0.4}/>
                                    <stop offset="95%" stopColor={isPositiveChange ? 'var(--color-chart-2)' : 'var(--color-destructive)'} stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <Tooltip
                                content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                    return (
                                    <div className="rounded-lg border bg-background p-2 shadow-sm">
                                        <div className="grid grid-cols-1 gap-2">
                                        <div className="flex flex-col">
                                            <span className="text-[0.70rem] uppercase text-muted-foreground">
                                            Price
                                            </span>
                                            <span className="font-bold text-muted-foreground">
                                            ${(payload[0].value as number).toFixed(2)}
                                            </span>
                                        </div>
                                        </div>
                                    </div>
                                    )
                                }
                                return null
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="y"
                                strokeWidth={2}
                                stroke={isPositiveChange ? 'hsl(var(--chart-2))' : 'hsl(var(--destructive))'}
                                fill={`url(#color-${coinId})`}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}

