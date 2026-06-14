import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@radix-ui/react-label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Pencil, UploadCloud } from 'lucide-react';
import React from 'react';
import InputError from '@/components/input-error';

interface PostDataType {
    id: number;
    title: string;
    category: string;
    status: string;
    content: String;
    image: string;
}

export default function PostEdit( { postData }: {postData: PostDataType} ) {

    const { data, setData, processing } = useForm<{
        title: string;
        category: string;
        status: string;
        content: String;
        image: File | null;
    }>({
        title: postData.title,
        category: postData.category,
        status: postData.status,
        content: postData.content,
        image: null,
    });

    const { errors } = usePage().props;

    function handleFormSubmit(e:React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        router.post(`/posts/${postData.id}`, {
            _method: 'put',
            ...data
        });
    }

    return (
        <>
            <Head title="Modifier" />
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
                                        <Select value={data.status == '1' ? '1' : '0'}
                                        onValueChange={e => setData('status', e)}>
                                            <SelectTrigger id='status' aria-invalid={!!errors.status}>
                                                <SelectValue>{data.status == '1' ? 'Activer' : 'Desactiver'} </SelectValue>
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
                                    <Label className='mb-1.5 block text-sm font-medium'>
                                        Photo
                                    </Label>

                                    {/* Priorité : nouvelle image choisie > image existante en BDD > dropzone */}
                                    {data.image || postData.image ? (
                                        <div className='flex items-center gap-4'>
                                            <label
                                                htmlFor='image'
                                                className='group relative h-40 w-32 flex-shrink-0 cursor-pointer overflow-hidden rounded-xl border'
                                            >
                                                <img
                                                    src={data.image
                                                        ? URL.createObjectURL(data.image)
                                                        : `/storage/${postData.image}`
                                                    }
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

                                            {/* Bouton annuler uniquement si une nouvelle image a été choisie */}
                                            {data.image && postData.image && (
                                                <button
                                                    type='button'
                                                    onClick={() => setData('image', null)}
                                                    className='text-xs text-destructive underline underline-offset-2'
                                                >
                                                    Annuler le changement
                                                </button>
                                            )}
                                        </div>
                                    ) : (
                                        // Aucune image ni en BDD ni choisie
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
                                        <span>Enregistrer les modifications</span>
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

PostEdit.layout = {
    breadcrumbs: [
        {
            title: 'Posts',
            href: '/posts',
        },
        {
            title: 'Modifier',
            href: '#'
        },
    ],
};
