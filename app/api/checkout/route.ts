import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: 'You must be signed in to purchase a plan.' }, { status: 401 });
        }

        const { amount, planName } = await req.json();

        if (!amount || amount <= 0) {
            return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
        }

        const checkoutSession = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: planName,
                        },
                        unit_amount: amount * 100, // amount in cents
                        recurring: { interval: 'month' },
                    },
                    quantity: 1,
                },
            ],
            mode: 'subscription',
            success_url: `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/en?success=true&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/en/pricing?canceled=true`,
            customer_email: session.user?.email || undefined,
            metadata: {
                userId: (session.user as { id: string }).id,
                planName: planName
            }
        });

        return NextResponse.json({ url: checkoutSession.url });
    } catch (error: unknown) {
        console.error('STRIPE_CHECKOUT_ERROR:', error);
        return NextResponse.json({
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            error: (error as any).message,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            detail: (error as any).raw?.message || (error as any).type || 'Internal Server Error'
        }, { status: 500 });
    }
}
