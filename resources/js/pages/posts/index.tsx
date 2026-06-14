import { Head, Link } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Posts() {
    return (
        <>
            <Head title="Posts" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                <div className='rounded border p-6 shadow-xl'>

                    <div className='flex items-center justify-between mb-6'>
                        <div className='relative w-full sm:w-1/3'>
                            <Input
                            id='search'
                            className='peer ps-9' placeholder='Votre recherche ...'
                            type='search'
                            />
                            <div className='text-muted-foreground/80 pointer-events-none absolute
                            inset-y-0 start-0 flex items-center justify-center ps-3
                            peer-disabled:opacity-50'>
                                <Search size={16} aria-hidden='true' />
                            </div>
                        </div>

                        <Button>
                            <Link href={'/posts/create'} prefetch>
                                Nouveau poste
                            </Link>
                        </Button>
                    </div>

                    <Card>
                        <CardContent>

                        </CardContent>
                    </Card>
                </div>

            </div>
        </>
    );
}

Posts.layout = {
    breadcrumbs: [
        {
            title: 'Posts',
            href: '/posts',
        },
    ],
};
