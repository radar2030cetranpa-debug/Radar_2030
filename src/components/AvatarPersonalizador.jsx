import React, { useState } from 'react';
import { X } from '@phosphor-icons/react';
import '../styles/avatarPersonalizador.css';

const AVATAR_PADRAO = {
    avatarModelo: 'raspado',
    avatarPele: 'media',
    avatarFundo: 'azul',
    avatarCorCabelo: '#3e2723'
};

const MODELOS = [
    { id: 'ombro-liso', nome: 'Liso na altura dos ombros' },
    { id: 'curto-lateral', nome: 'Curto repartido de lado' },
    { id: 'trancas-laterais', nome: 'Duas tranças laterais' },
    { id: 'ondulado-franja', nome: 'Longo ondulado com franja' },
    { id: 'curto-cacheado', nome: 'Curto encaracolado e volumoso' },
    { id: 'volumoso-assimetrico', nome: 'Volumoso assimétrico' },
    { id: 'coque-franja', nome: 'Coque alto com franja' },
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
    const modelosAntigos = {
        curto: 'curto-lateral',
        longo: 'ombro-liso',
        'curto-feminino': 'curto-lateral',
        pixie: 'curto-lateral',
        'longo-liso': 'ombro-liso',
        'longo-ondulado': 'ondulado-franja',
        cacheado: 'curto-cacheado',
        crespo: 'volumoso-assimetrico',
        coque: 'coque-franja',
        careca: 'raspado'
    };
    if (modelosAntigos[modelo]) return modelosAntigos[modelo];
    return AVATAR_PADRAO.avatarModelo;
}

function cabeloAtras(modelo, cor) {
    switch (modelo) {
        case 'ombro-liso':
            return <path d="M31 55c-4-25 7-41 29-41s33 16 29 41l3 39c-7 8-15 6-17-4l-3-33H48l-3 33c-2 10-10 12-17 4l3-39Z" fill={cor} />;
        case 'curto-lateral':
            return <path d="M33 55c-3-25 7-41 27-41s30 16 27 41l-7 10H41l-8-10Z" fill={cor} />;
        case 'trancas-laterais':
            return (
                <g>
                    <path d="M34 53c-3-24 7-39 26-39s29 15 26 39l-7 9H41l-7-9Z" fill={cor} />
                    <path d="M37 53c-8 12-5 17-1 22s4 11-1 16 0 13 3 18m45-56c8 12 5 17 1 22s-4 11 1 16 0 13-3 18" fill="none" stroke={cor} strokeWidth="8" strokeLinecap="round" />
                    <path d="M34 65l7 6-6 8 6 7-7 8m52-29-7 6 6 8-6 7 7 8" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2.2" strokeLinecap="round" />
                </g>
            );
        case 'ondulado-franja':
            return <path d="M31 55c-4-25 7-41 29-41s33 16 29 41c-8 8-5 17 1 23-9 8-5 17 0 23l-4 18H73l3-38H44l3 38H29l-4-18c6-7 9-15 1-23 6-8 9-16 5-23Z" fill={cor} />;
        case 'curto-cacheado':
            return <path d="M31 57c-10-4-9-17 0-21-5-11 4-21 15-17 2-13 16-17 24-8 9-11 25-6 25 7 13-4 23 7 17 18 12 4 12 18 1 23l-8 14H38l-7-16Z" fill={cor} />;
        case 'volumoso-assimetrico':
            return <path d="M30 58c-10-5-8-18 1-21-5-11 5-21 16-17 4-15 20-20 29-8 15-10 31 1 28 16 11 8 7 21-4 25-6 4-5 13-1 19l-8 13H40l-9-14c5-6 6-10-1-13Z" fill={cor} />;
        case 'coque-franja':
            return (
                <g>
                    <circle cx="60" cy="15" r="15" fill={cor} />
                    <path d="M34 54c-3-23 7-38 26-38s29 15 26 38l-7 10H41l-7-10Z" fill={cor} />
                    <path d="M37 44c7-8 13-10 20-8s13 1 25 8l-1 10c-9-1-15-5-20-10-6 6-13 10-24 11Z" fill={cor} />
                </g>
            );
        case 'raspado':
            return <path d="M37 48c4-14 11-22 23-22s19 8 23 22c-7-4-14-6-23-6s-16 2-23 6Z" fill={cor} />;
        default:
            return null;
    }
}

function cabeloFrente(modelo, cor) {
    switch (modelo) {
        case 'ombro-liso':
            return <path d="M36 47c2-20 10-31 24-31 15 0 23 11 24 31-9-2-15-7-20-15-7 9-15 13-28 15Z" fill={cor} />;
        case 'curto-lateral':
            return <path d="M35 47c2-20 11-31 25-31 15 0 23 11 24 30-10-5-16-10-20-17-7 10-16 16-29 18Z" fill={cor} />;
        case 'trancas-laterais':
            return <path d="M35 47c2-20 10-31 25-31s23 11 24 31c-8-3-14-8-19-16-8 9-17 14-30 16Z" fill={cor} />;
        case 'ondulado-franja':
            return <path d="M34 48c1-21 10-32 26-32 16 0 25 12 24 31-6-7-11-8-16-5-5 3-10 2-14-3-5 8-11 10-20 9Z" fill={cor} />;
        case 'curto-cacheado':
            return <path d="M31 49c-2-22 9-37 29-37s31 15 29 37c-5-8-10-10-15-7-5-8-12-8-17-2-7-7-16-4-18 5-3-2-5 0-8 4Z" fill={cor} />;
        case 'volumoso-assimetrico':
            return <path d="M30 48c-1-22 10-36 29-36 18 0 29 13 29 35-8-7-14-8-20-3-7 5-15 4-21-1-4 6-9 9-17 10Z" fill={cor} />;
        case 'coque-franja':
            return <path d="M35 47c2-20 11-30 25-30 15 0 23 11 24 30-8-2-14-7-19-14-8 9-17 13-30 14Z" fill={cor} />;
        case 'raspado':
            return <path d="M39 43c4-11 10-16 21-16s17 5 21 16c-7-4-14-5-21-5s-14 1-21 5Z" fill={cor} />;
        default:
            return null;
    }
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
    const usaGravata = ['trancas-laterais', 'curto-cacheado', 'coque-franja'].includes(modelo);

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
            <path d="M10 122c2-25 21-40 50-40s48 15 50 40H10Z" fill={usaGravata ? '#f8fafc' : '#17345f'} />
            {cabeloAtras(modelo, corCabelo)}
            <path d="M49 73h22v18H49z" fill={tom.cor} />
            <ellipse cx="60" cy="53" rx="23" ry="28" fill={tom.cor} />
            {cabeloFrente(modelo, corCabelo)}
            <ellipse cx="51" cy="55" rx="2.4" ry="3" fill="#273444" />
            <ellipse cx="69" cy="55" rx="2.4" ry="3" fill="#273444" />
            <circle cx="51.8" cy="54.2" r="0.8" fill="#fff" />
            <circle cx="69.8" cy="54.2" r="0.8" fill="#fff" />
            <path d="M45 49c2-2 5-3 8-2m14 0c3-1 6 0 8 2" fill="none" stroke="#533a31" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="44" cy="64" r="4" fill="#ec7775" fillOpacity=".22" />
            <circle cx="76" cy="64" r="4" fill="#ec7775" fillOpacity=".22" />
            <path d="M57 64c2 2 4 2 6 0" fill="none" stroke="#934e4b" strokeWidth="1.8" strokeLinecap="round" />
            {usaGravata ? (
                <>
                    <path d="M43 85l17 17 17-17 7 6-10 26H46L36 91l7-6Z" fill="#fff" stroke="#d3dce8" strokeWidth="1.5" />
                    {modelo === 'curto-cacheado' ? (
                        <path d="M50 93l6-4 4 3 4-3 6 4-6 7h-8l-6-7Z" fill="#d7263d" />
                    ) : (
                        <>
                            <path d="M54 91l6 4 6-4 5 5-11 22-11-22 5-5Z" fill="#d7263d" />
                            <path d="M55 91h10l-5 5-5-5Z" fill="#b61f32" />
                        </>
                    )}
                </>
            ) : (
                <>
                    <path d="M45 86l15 16 15-16" fill="none" stroke="#f8fafc" strokeWidth="4" strokeLinejoin="round" />
                    <path d="M50 84l10 9 10-9" fill="none" stroke="#264e7b" strokeWidth="1.5" />
                </>
            )}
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
                                <AvatarIlustracao
                                    {...avatar}
                                    avatarModelo={modelo.id}
                                    avatarFundo="azul"
                                    tamanho={82}
                                    className="avatar-model-art"
                                />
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
