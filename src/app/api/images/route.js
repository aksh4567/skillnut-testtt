import { NextResponse } from 'next/server';

const Data = {
    name: "Super 30",
    count: 4,
    images: [
        {
            url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=500",

            ready: true,
            error: false
        },
        {
            url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=500",

            ready: true,
            error: false
        },
        {
            url: "",
            ready: false,
            error: true
        },
        {
            url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=500",
            ready: true,
            error: false
        }
    ]
};


export async function GET() {
    return NextResponse.json(Data);
}
