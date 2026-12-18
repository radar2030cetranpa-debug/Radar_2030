import React, { useState } from 'react';
import { X } from '@phosphor-icons/react';
import '../styles/avatarPersonalizador.css';

const AVATAR_PADRAO = {
    avatarModelo: 'curto',
    avatarPele: 'media',
    avatarFundo: 'azul'
};

const MODELOS = [
    { id: 'curto', nome: 'Curto' },
    { id: 'longo', nome: 'Longo' },
    { id: 'cacheado', nome: 'Cacheado' },
    { id: 'crespo', nome: 'Crespo' },
    { id: 'careca', nome: 'Careca' }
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

const CORES_CABELO = {
    curto: '#263238',
    longo: '#3e2723',
    cacheado: '#35251f',
    crespo: '#211b19',
    careca: '#263238'
};

function cabeloAtras(modelo) {
    if (modelo === 'longo') {
        return <path d="M31 57c-2-26 8-42 29-42s32 16 29 42l8 35-16 5-4-31H43l-4 31-16-5 8-35Z" fill={CORES_CABELO[modelo]} />;
    }

    if (modelo === 'cacheado' || modelo === 'crespo') {
        return <path d="M31 58c-5-26 7-44 29-44s34 18 29 44l-7 11H38l-7-11Z" fill={CORES_CABELO[modelo]} />;
    }

    if (modelo === 'curto') {
        return <path d="M35 53c-3-23 6-37 25-37s28 14 25 37l-7 9H42l-7-9Z" fill={CORES_CABELO[modelo]} />;
    }

    return null;
}

function cabeloFrente(modelo) {
    if (modelo === 'curto') {
        return <path d="M37 45c3-18 10-25 23-25 14 0 21 8 24 24-9-2-16-7-20-13-7 8-16 12-27 14Z" fill={CORES_CABELO[modelo]} />;
    }

    if (modelo === 'longo') {
        return <path d="M35 48c2-20 10-30 25-30 16 0 24 11 25 29-9-3-15-8-20-15-8 9-17 14-30 16Z" fill={CORES_CABELO[modelo]} />;
    }

    if (modelo === 'cacheado') {
        return <path d="M34 48c0-20 10-32 26-32 17 0 27 13 26 32-5-7-9-9-13-10-4 5-8 6-12 3-5 7-14 10-27 7Z" fill={CORES_CABELO[modelo]} />;
    }

    if (modelo === 'crespo') {
        return <path d="M32 48c-1-23 10-37 28-37 19 0 30 14 28 37-6-4-9-9-10-14-6 5-11 5-16 1-5 7-15 10-30 8Z" fill={CORES_CABELO[modelo]} />;
    }

    return null;
}

export function AvatarIlustracao({
    avatarModelo = AVATAR_PADRAO.avatarModelo,
    avatarPele = AVATAR_PADRAO.avatarPele,
    avatarFundo = AVATAR_PADRAO.avatarFundo,
    tamanho = 48,
    className = ''
}) {
    const tom = TONS_PELE.find((item) => item.id === avatarPele) || TONS_PELE[1];
    const fundo = FUNDOS.find((item) => item.id === avatarFundo) || FUNDOS[0];
    const modelo = MODELOS.some((item) => item.id === avatarModelo) ? avatarModelo : AVATAR_PADRAO.avatarModelo;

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
            {cabeloAtras(modelo)}
            <ellipse cx="60" cy="53" rx="23" ry="28" fill={tom.cor} />
            {cabeloFrente(modelo)}
            <path d="M48 54h4m16 0h4" stroke="#38251f" strokeWidth="3" strokeLinecap="round" />
            <path d="M57 64c2 2 4 2 6 0" stroke="#8f4e45" strokeWidth="2" strokeLinecap="round" />
            <path d="M49 91l11 9 11-9" fill="#fff" />
            <path d="M55 94h10l-5 7z" fill="#e5242a" />
        </svg>
    );
}

export function AvatarPersonalizador({ avatarAtual, aoSalvar, aoFechar, salvando = false }) {
    const [avatar, setAvatar] = useState({
        avatarModelo: avatarAtual?.avatarModelo || AVATAR_PADRAO.avatarModelo,
        avatarPele: avatarAtual?.avatarPele || AVATAR_PADRAO.avatarPele,
        avatarFundo: avatarAtual?.avatarFundo || AVATAR_PADRAO.avatarFundo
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
                            >
                                <AvatarIlustracao {...avatar} avatarModelo={modelo.id} tamanho={58} />
                                <span>{modelo.nome}</span>
                            </button>
                        ))}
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
