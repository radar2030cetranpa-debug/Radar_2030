import React, { useState } from 'react';
import { X } from '@phosphor-icons/react';
import '../styles/avatarPersonalizador.css';

const AVATAR_PADRAO = {
    avatarModelo: 'curto-feminino',
    avatarPele: 'media',
    avatarFundo: 'azul',
    avatarCorCabelo: '#3e2723'
};

const MODELOS = [
    { id: 'curto-feminino', nome: 'Curto feminino' },
    { id: 'pixie', nome: 'Pixie' },
    { id: 'longo-liso', nome: 'Longo liso' },
    { id: 'longo-ondulado', nome: 'Longo ondulado' },
    { id: 'cacheado', nome: 'Cacheado' },
    { id: 'crespo', nome: 'Crespo' },
    { id: 'coque', nome: 'Coque' },
    { id: 'raspado', nome: 'Raspado' }
];

const CORES_CABELO = [
    { nome: 'Preto', cor: '#211b19' },
    { nome: 'Castanho escuro', cor: '#3e2723' },
    { nome: 'Castanho', cor: '#70452e' },
    { nome: 'Caramelo', cor: '#b7793e' },
    { nome: 'Ruivo', cor: '#b94b31' },
    { nome: 'Loiro escuro', cor: '#c69b42' },
    { nome: 'Loiro', cor: '#e5c76b' },
    { nome: 'Platinado', cor: '#ece9e1' },
    { nome: 'Rosa', cor: '#d9468f' },
    { nome: 'Roxo', cor: '#8b5cf6' },
    { nome: 'Azul', cor: '#2563eb' },
    { nome: 'Verde', cor: '#22865d' }
];

const TONS_PELE = [
    { id: 'clara', nome: 'Clara', cor: '#f4c7a1' },
    { id: 'media', nome: 'Média', cor: '#d99a6c' },
    { id: 'escura', nome: 'Escura', cor: '#a96543' },
    { id: 'retinta', nome: 'Retinta', cor: '#70402f' }
];

const FUNDOS = [
    { id: 'azul', nome: 'Azul', cor: '#dbeafe' },
    { id: 'coral', nome: 'Coral', cor: '#ffe0dc' },
    { id: 'verde', nome: 'Verde', cor: '#d8f3e7' },
    { id: 'lilas', nome: 'Lilás', cor: '#eee2ff' },
    { id: 'amarelo', nome: 'Amarelo', cor: '#fff1c2' },
    { id: 'grafite', nome: 'Grafite', cor: '#dbe1e8' }
];

function normalizarModelo(modelo) {
    if (MODELOS.some((item) => item.id === modelo)) return modelo;
    if (modelo === 'curto') return 'curto-feminino';
    if (modelo === 'longo') return 'longo-liso';
    if (modelo === 'careca') return 'raspado';
    return AVATAR_PADRAO.avatarModelo;
}

function cabeloAtras(modelo, cor) {
    if (modelo === 'curto-feminino') {
        return <path d="M33 55c-3-25 7-41 27-41s30 16 27 41l-2 23c-1 10-8 16-17 16H52c-9 0-16-6-17-16l-2-23Z" fill={cor} />;
    }

    if (modelo === 'pixie') {
        return <path d="M34 54c-3-24 7-38 26-38s29 14 26 38l-7 10H41l-7-10Z" fill={cor} />;
    }

    if (modelo === 'longo-liso') {
        return <path d="M31 57c-3-27 8-42 29-42s32 15 29 42l5 61H82l-3-47H41l-3 47H26l5-61Z" fill={cor} />;
    }

    if (modelo === 'longo-ondulado') {
        return <path d="M31 57c-3-27 8-42 29-42s32 15 29 42c-8 8-5 16 0 23-9 7-5 16 1 22l-4 16H73l3-36H44l3 36H29l-4-16c6-7 9-15 1-22 6-8 9-16 5-23Z" fill={cor} />;
    }

    if (modelo === 'cacheado') {
        return <path d="M31 59c-9-4-9-15-1-19-4-10 4-18 14-16 3-11 16-14 23-6 9-8 21-4 23 7 10 0 16 10 10 19 7 6 5 17-4 20l-4 15H39l-8-20Z" fill={cor} />;
    }

    if (modelo === 'crespo') {
        return <path d="M31 58c-10-4-9-17 0-21-5-11 4-21 15-17 2-13 16-17 24-8 9-11 25-6 25 7 13-4 23 7 17 18 12 4 12 18 1 23l-8 11H38l-7-13Z" fill={cor} />;
    }

    if (modelo === 'coque') {
        return (
            <>
                <circle cx="60" cy="17" r="15" fill={cor} />
                <path d="M34 54c-3-23 7-37 26-37s29 14 26 37l-7 10H41l-7-10Z" fill={cor} />
            </>
        );
    }

    if (modelo === 'raspado') {
        return <path d="M37 48c2-15 9-23 23-23s21 8 23 23l-5 8H42l-5-8Z" fill={cor} />;
    }

    return null;
}

function cabeloFrente(modelo, cor) {
    if (modelo === 'curto-feminino') {
        return <path d="M36 48c2-19 10-29 24-29 15 0 23 10 24 29-8-1-15-6-20-13-7 8-16 12-28 13Z" fill={cor} />;
    }

    if (modelo === 'pixie') {
        return <path d="M35 49c2-21 11-31 25-31 15 0 23 11 24 29-9-4-15-8-19-14-7 9-17 14-30 16Z" fill={cor} />;
    }

    if (modelo === 'longo-liso' || modelo === 'coque') {
        return <path d="M36 48c2-19 10-29 24-29 15 0 23 10 24 29-8-2-15-7-20-14-7 9-16 13-28 14Z" fill={cor} />;
    }

    if (modelo === 'longo-ondulado') {
        return <path d="M35 49c1-21 10-32 25-32 16 0 25 12 24 31-6-8-11-8-16-5-5 3-9 2-13-3-5 8-11 10-20 9Z" fill={cor} />;
    }

    if (modelo === 'cacheado') {
        return <path d="M33 49c-2-18 8-32 27-32 18 0 29 14 27 32-5-7-9-9-14-6-4-7-11-7-15-1-6-6-15-4-17 4-3-2-5 0-8 3Z" fill={cor} />;
    }

    if (modelo === 'crespo') {
        return <path d="M31 49c-2-22 9-37 29-37s31 15 29 37c-5-8-10-10-15-7-5-8-12-8-17-2-7-7-16-4-18 5-3-2-5 0-8 4Z" fill={cor} />;
    }

    if (modelo === 'raspado') {
        return <path d="M39 43c4-11 10-16 21-16s17 5 21 16c-7-4-14-5-21-5s-14 1-21 5Z" fill={cor} />;
    }

    return null;
}

export function AvatarIlustracao({
    avatarModelo = AVATAR_PADRAO.avatarModelo,
    avatarPele = AVATAR_PADRAO.avatarPele,
    avatarFundo = AVATAR_PADRAO.avatarFundo,
    avatarCorCabelo = AVATAR_PADRAO.avatarCorCabelo,
    tamanho = 48,
    className = ''
}) {
    const tom = TONS_PELE.find((item) => item.id === avatarPele) || TONS_PELE[1];
    const fundo = FUNDOS.find((item) => item.id === avatarFundo) || FUNDOS[0];
    const modelo = normalizarModelo(avatarModelo);
    const corCabelo = /^#[0-9a-f]{6}$/i.test(avatarCorCabelo || '')
        ? avatarCorCabelo
        : AVATAR_PADRAO.avatarCorCabelo;

    return (
        <svg
            className={className}
            width={tamanho}
            height={tamanho}
            viewBox="0 0 120 120"
            role="img"
            aria-label="Avatar personalizado"
            style={{ display: 'block', flexShrink: 0, borderRadius: '50%' }}
        >
            <circle cx="60" cy="60" r="60" fill={fundo.cor} />
            <path d="M10 122c2-25 21-40 50-40s48 15 50 40H10Z" fill="#17468b" />
            <path d="M49 73h22v18H49z" fill={tom.cor} />
            {cabeloAtras(modelo, corCabelo)}
            <ellipse cx="60" cy="53" rx="23" ry="28" fill={tom.cor} />
            {cabeloFrente(modelo, corCabelo)}
            <path d="M48 54h4m16 0h4" stroke="#38251f" strokeWidth="3" strokeLinecap="round" />
            <path d="M57 64c2 2 4 2 6 0" stroke="#8f4e45" strokeWidth="2" strokeLinecap="round" />
            <path d="M49 91l11 9 11-9" fill="#fff" />
            <path d="M55 94h10l-5 7z" fill="#e5242a" />
        </svg>
    );
}

export function AvatarPersonalizador({ avatarAtual, aoSalvar, aoFechar, salvando = false }) {
    const [avatar, setAvatar] = useState({
        avatarModelo: normalizarModelo(avatarAtual?.avatarModelo),
        avatarPele: avatarAtual?.avatarPele || AVATAR_PADRAO.avatarPele,
        avatarFundo: avatarAtual?.avatarFundo || AVATAR_PADRAO.avatarFundo,
        avatarCorCabelo: avatarAtual?.avatarCorCabelo || AVATAR_PADRAO.avatarCorCabelo
    });

    const atualizar = (campo, valor) => setAvatar((atual) => ({ ...atual, [campo]: valor }));

    return (
        <div className="avatar-editor-backdrop">
            <section
                className="avatar-editor-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="avatar-editor-title"
            >
                <header className="avatar-editor-header">
                    <div>
                        <p className="avatar-editor-eyebrow">Seu perfil</p>
                        <h2 id="avatar-editor-title">Personalize seu avatar</h2>
                    </div>
                    <button type="button" className="avatar-editor-close" onClick={aoFechar} aria-label="Fechar">
                        <X size={22} weight="bold" aria-hidden="true" />
                    </button>
                </header>

                <div className="avatar-editor-preview">
                    <AvatarIlustracao {...avatar} tamanho={132} />
                    <p>Monte um boneco e escolha o fundo para sua foto de perfil.</p>
                </div>

                <fieldset className="avatar-editor-fieldset">
                    <legend>Boneco</legend>
                    <div className="avatar-model-grid">
                        {MODELOS.map((modelo) => (
                            <button
                                key={modelo.id}
                                type="button"
                                className={`avatar-model-option${avatar.avatarModelo === modelo.id ? ' is-selected' : ''}`}
                                onClick={() => atualizar('avatarModelo', modelo.id)}
                                aria-pressed={avatar.avatarModelo === modelo.id}
                                aria-label={`Cabelo: ${modelo.nome}`}
                            >
                                <AvatarIlustracao {...avatar} avatarModelo={modelo.id} tamanho={58} />
                            </button>
                        ))}
                    </div>
                </fieldset>

                <fieldset className="avatar-editor-fieldset">
                    <legend>Cor do cabelo</legend>
                    <div className="avatar-hair-color-grid">
                        {CORES_CABELO.map((tom) => (
                            <button
                                key={tom.nome}
                                type="button"
                                className={`avatar-hair-color-option${avatar.avatarCorCabelo === tom.cor ? ' is-selected' : ''}`}
                                onClick={() => atualizar('avatarCorCabelo', tom.cor)}
                                aria-label={`Cabelo ${tom.nome}`}
                                aria-pressed={avatar.avatarCorCabelo === tom.cor}
                                title={tom.nome}
                            >
                                <span style={{ backgroundColor: tom.cor }} />
                            </button>
                        ))}
                        <label className="avatar-custom-hair-color">
                            <span>Personalizada</span>
                            <input
                                type="color"
                                value={avatar.avatarCorCabelo}
                                onChange={(event) => atualizar('avatarCorCabelo', event.target.value)}
                                aria-label="Escolher cor personalizada para o cabelo"
                            />
                        </label>
                    </div>
                </fieldset>

                <fieldset className="avatar-editor-fieldset">
                    <legend>Tom de pele</legend>
                    <div className="avatar-color-grid">
                        {TONS_PELE.map((tom) => (
                            <button
                                key={tom.id}
                                type="button"
                                className={`avatar-color-option${avatar.avatarPele === tom.id ? ' is-selected' : ''}`}
                                onClick={() => atualizar('avatarPele', tom.id)}
                                aria-label={`Tom de pele ${tom.nome}`}
                                aria-pressed={avatar.avatarPele === tom.id}
                            >
                                <span style={{ backgroundColor: tom.cor }} />
                                <small>{tom.nome}</small>
                            </button>
                        ))}
                    </div>
                </fieldset>

                <fieldset className="avatar-editor-fieldset">
                    <legend>Fundo</legend>
                    <div className="avatar-color-grid avatar-background-grid">
                        {FUNDOS.map((fundo) => (
                            <button
                                key={fundo.id}
                                type="button"
                                className={`avatar-color-option${avatar.avatarFundo === fundo.id ? ' is-selected' : ''}`}
                                onClick={() => atualizar('avatarFundo', fundo.id)}
                                aria-label={`Fundo ${fundo.nome}`}
                                aria-pressed={avatar.avatarFundo === fundo.id}
                            >
                                <span style={{ backgroundColor: fundo.cor }} />
                                <small>{fundo.nome}</small>
                            </button>
                        ))}
                    </div>
                </fieldset>

                <footer className="avatar-editor-actions">
                    <button type="button" className="avatar-editor-cancel" onClick={aoFechar} disabled={salvando}>
                        Cancelar
                    </button>
                    <button type="button" className="avatar-editor-save" onClick={() => aoSalvar(avatar)} disabled={salvando}>
                        {salvando ? 'Salvando...' : 'Salvar avatar'}
                    </button>
                </footer>
            </section>
        </div>
    );
}
