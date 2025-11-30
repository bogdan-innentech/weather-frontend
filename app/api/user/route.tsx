import { NextResponse } from 'next/server';

export type User = {
    id: number;
    name: string;
    email: string;
};

export async function GET() {
	return NextResponse.json(
	{
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com'
	});
}
