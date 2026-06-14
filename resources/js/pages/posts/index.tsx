import { Head, Link, router, usePage } from '@inertiajs/react'
import { Input } from '@/components/ui/input';
import { Pencil, Search, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import React, { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import debounce from 'lodash/debounce';
import InertiaPagination from '@/components/inertia-pagination';


interface LinksType {
    url: string;
    label: string;
    active: boolean;
}

interface PostType {
    id: number;
    title: string;
    category: string;
    status: string;
    content: String;
    image: string;
}

interface Props {
    data: PostType[];
    links: LinksType[];
    from: number;
    to: number;
    total: number;
}

export default function PostsIndex({posts}: {posts: Props}) {
    console.log(posts);

    const {flash} = usePage<{flash: {message?: string}}>().props;

    useEffect(() => {
        if (flash.message) {
            toast.success(flash.message)
        }
    }, [flash.message]);

    const handleSearch = useRef(
        debounce((query: string) => {
            router.get('/posts', {search: query}, { preserveState: true, replace: true})
        }, 500),
    ).current;

    function onSearchChange(e:React.ChangeEvent<HTMLInputElement>) {
        const query = e.target.value;
        handleSearch(query);
    }

    function handleDeletePost(id: number){
        if (confirm('Supprimer ce post ?')) {
            router.delete(`/posts/${id}`);
        }
    }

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
                            onChange={onSearchChange}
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
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>#</TableHead>
                                        <TableHead>Image</TableHead>
                                        <TableHead>Titre</TableHead>
                                        <TableHead>Contenue</TableHead>
                                        <TableHead>Categorie</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {posts.data?.map((post, index) => (
                                        <TableRow key={post.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>
                                                <img src={`/storage/${post.image}`} alt={post.title} className='w-14 h-11 object-cover rounded'/>
                                            </TableCell>
                                            <TableCell>{post.title}</TableCell>
                                            <TableCell>{post.content.substring(0, 50)}</TableCell>
                                            <TableCell>{post.category}</TableCell>
                                            <TableCell>
                                                {post.status == '0' ? (
                                                    <Badge className='bg-red-600 font-semibold'>
                                                        Desactiver
                                                    </Badge>
                                                ) : (
                                                    <Badge className='bg-green-600 font-semibold'>
                                                        Activer
                                                    </Badge>
                                                )}
                                            </TableCell>
                                            <TableCell className="text-right space-x-2">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/posts/${post.id}/edit`}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button variant="ghost" size="icon"
                                                onClick={() => handleDeletePost(post.id)}>
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}

                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <InertiaPagination posts={posts}/>
                </div>

            </div>
        </>
    );
}

PostsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Posts',
            href: '/posts',
        },
    ],
};
