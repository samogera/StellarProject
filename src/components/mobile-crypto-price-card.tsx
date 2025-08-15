
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Image from 'next/image';

interface PriceData {
    price: number;
    change24h: number;
    logo: string;
}

export default function MobileCryptoPriceCard({ coinId, coinName, symbol }: { coinId: string, coinName: string, symbol: string }) {
    const [data, setData] = useState<PriceData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const marketResponse = await fetch(`https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`);
                if (!marketResponse.ok) throw new Error(`Failed to fetch market data for ${coinName}`);
                const marketResult = await marketResponse.json();

                setData({
                    price: marketResult.market_data.current_price.usd,
                    change24h: marketResult.market_data.price_change_percentage_24h,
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
        return <Skeleton className="h-[88px] w-full" />;
    }

    if (error || !data) {
        return (
            <Card>
                <CardContent className="pt-6">
                    <p className="text-sm text-destructive">Could not load {coinName} price.</p>
                </CardContent>
            </Card>
        );
    }
    
    const isPositiveChange = data.change24h >= 0;

    return (
        <Card>
            <CardContent className="pt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                     <Image src={data.logo} alt={`${coinName} logo`} width={32} height={32} />
                     <div>
                        <p className="text-lg font-bold">{coinName} ({symbol.toUpperCase()})</p>
                        <p className="text-xs text-muted-foreground">Live Price</p>
                     </div>
                </div>
                 <div className="flex flex-col items-end">
                    <p className="text-lg font-bold">${data.price.toLocaleString()}</p>
                    <div className={`flex items-center text-xs font-semibold ${isPositiveChange ? 'text-green-500' : 'text-red-500'}`}>
                        {isPositiveChange ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" /> }
                        {data.change24h.toFixed(2)}% (24h)
                    </div>
                 </div>
            </CardContent>
        </Card>
    );
}
