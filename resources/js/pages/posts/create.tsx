import { Head, Link, useForm } from '@inertiajs/react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@radix-ui/react-label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Pencil, UploadCloud, X } from 'lucide-react';
import React from 'react';
import InputError from '@/components/input-error';

export default function PostCreate() {

    const { data, setData, post, errors, processing } = useForm<{
        title: string;
        category: string;
        status: string;
        content: String;
        image: File | null;
    }>({
        title: '',
        category: '',
        status: '',
        content: '',
        image: null
    });

    function handleFormSubmit(e:React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/posts');
    }

    return (
        <>
            <Head title="Posts" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className='rounded border p-6 shadow-xl'>

                    <div className='mb-5 flex items-center justify-between'>
                        <div className='text-xl text-slate-600'>Creer un poste</div>
                        <Button>
                            <Link href={'/posts'} prefetch>
                                Retour
                            </Link>
                        </Button>
                    </div>

                    <Card>
                        <CardContent>
                            <form onSubmit={handleFormSubmit}>
                                <div className='grid grid-cols-2 gap-4'>
                                    <div className='col-span-2'>
                                        <Label htmlFor='title'>Titre</Label>
                                        <Input type='text' id='title' placeholder='Entre le titre'
                                        value={data.title}
                                        onChange={e => setData('title', e.target.value)}
                                        aria-invalid={!!errors.title}
                                        />
                                        <InputError message={errors.title} />
                                    </div>
                                    <div className='col-span-2 md:col-span-1'>
                                        <Label htmlFor='category'>Categorie</Label>
                                        <Select value={data.category}
                                        onValueChange={e => setData('category', e)}
                                        >
                                            <SelectTrigger id='category' aria-invalid={!!errors.category}>
                                                <SelectValue placeholder='Selectionner un categorie'></SelectValue>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value='Marvel'>Marvel</SelectItem>
                                                <SelectItem value='DC'>DC</SelectItem>
                                                <SelectItem value='Dysne'>Dysne</SelectItem>
                                                <SelectItem value='Paramout'>Paramout</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.category} />
                                    </div>
                                    <div className='col-span-2 md:col-span-1'>
                                        <Label htmlFor='status'>Statut</Label>
                                        <Select value={data.status}
                                        onValueChange={e => setData('status', e)}>
                                            <SelectTrigger id='status' aria-invalid={!!errors.status}>
                                                <SelectValue placeholder='Selectionner un statut'></SelectValue>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value='1'>Activer</SelectItem>
                                                <SelectItem value='0'>Desactiver</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <InputError message={errors.status} />
                                    </div>
                                </div>

                                <div className='mt-4'>
                                    <Label htmlFor='content'>Contenu</Label>
                                    <Textarea rows={6} id='content' placeholder='Votre contenue ..'
                                    value={data.content}
                                    onChange={(e) => setData('content', e.target.value)}
                                    aria-invalid={!!errors.content}
                                    />
                                    <InputError message={errors.content} />
                                </div>

                                <div className='mt-4'>
                                    <Label htmlFor='image' className='mb-1.5 block text-sm font-medium'>
                                        Photo de profil
                                    </Label>

                                    {data.image ? (
                                        <div className='flex items-center gap-4'>
                                            <label
                                                htmlFor='image'
                                                className='group relative h-40 w-32 flex-shrink-0 cursor-pointer overflow-hidden rounded-xl border'
                                            >
                                                <img
                                                    src={URL.createObjectURL(data.image)}
                                                    alt='Aperçu'
                                                    className='h-full w-full object-cover transition duration-300 group-hover:brightness-50'
                                                />
                                                <div className='absolute inset-0 flex flex-col items-center justify-center gap-1 opacity-0 transition duration-300 group-hover:opacity-100'>
                                                    <Pencil className='h-5 w-5 text-white' />
                                                    <span className='text-xs font-medium text-white'>Modifier</span>
                                                </div>
                                                <Input
                                                    id='image'
                                                    type='file'
                                                    accept='image/*'
                                                    className='hidden'
                                                    onChange={e => {
                                                        const file = e.target.files?.[0];
                                                        if (file) setData('image', file);
                                                    }}
                                                />
                                            </label>
                                        </div>
                                    ) : (
                                        <label
                                            htmlFor='image'
                                            className='group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/30 px-4 py-10 text-center transition hover:border-primary/50 hover:bg-muted/50'
                                        >
                                            <UploadCloud className='h-6 w-6 text-muted-foreground group-hover:text-primary transition' />
                                            <div>
                                                <p className='text-sm font-medium'>
                                                    Glissez ou{' '}
                                                    <span className='text-primary underline underline-offset-2'>
                                                        parcourez
                                                    </span>
                                                </p>
                                                <p className='mt-1 text-xs text-muted-foreground'>
                                                    PNG, JPG — format portrait recommandé
                                                </p>
                                            </div>
                                            <Input
                                                id='image'
                                                type='file'
                                                accept='image/*'
                                                className='hidden'
                                                onChange={e => {
                                                    const file = e.target.files?.[0];
                                                    if (file) setData('image', file);
                                                }}
                                                aria-invalid={!!errors.image}
                                            />
                                        </label>
                                    )}

                                    <InputError message={errors.image} />
                                </div>

                                <div className='mt-4 text-end'>
                                    <Button type='submit' disabled={processing}>
                                        {processing && <Loader2 className='animate-spin' /> }
                                        <span>Enregistrer</span>
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                </div>
            </div>
        </>
    );
}

PostCreate.layout = {
    breadcrumbs: [
        {
            title: 'Posts',
            href: '/posts',
        },
        {
            title: 'Nouveau',
            href: '/posts/create',
        },
    ],
};
