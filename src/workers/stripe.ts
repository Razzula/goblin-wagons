import Stripe from 'stripe';

function createSession(env: Env): Stripe {
    return new Stripe(env.STRIPE_API_KEY, {
		apiVersion: '2026-02-25.clover',
	});
}

export async function createCheckoutSession(request: Request, env: Env) {
	const stripe = createSession(env);

    const formData = await request.formData();
    const priceID = formData.get('price_id') as string | undefined;
	const lookupKey = formData.get('lookup_key') as string | undefined;

	const prices = lookupKey ? await stripe.prices.list({
		lookup_keys: [lookupKey],
		expand: ['data.product'],
	}) : null;

	const session = await stripe.checkout.sessions.create({
		billing_address_collection: 'auto',
		line_items: [
			{
				price: priceID ?? (prices ? prices.data[0].id : undefined),
				quantity: 1,
			},
		],
		mode: 'subscription',
		success_url: `http://localhost:4242/success.html?session_id={CHECKOUT_SESSION_ID}`,
		payment_method_types: ['bacs_debit'],
	});

	return Response.redirect(session.url!, 303);
}
