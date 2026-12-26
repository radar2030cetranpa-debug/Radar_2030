// src/pages/RecuperarSenha.jsx
import React, { useState, useEffect } from 'react';
import * as authService from '../services/auth';
import { ApiError } from '../services/api';
import Swal from 'sweetalert2';

export function RecuperarSenha({ onVoltar, tokenInicial = '' }) {
    // Link do e-mail (convite ou recuperação) chega como /?token=...
    const tokenDaUrl = tokenInicial || new URLSearchParams(window.location.search).get('token') || '';
    const [etapa, setEtapa] = useState(tokenDaUrl ? 'redefinir' : 'email'); // 'email' | 'enviado' | 'redefinir'
    const [email, setEmail] = useState('');
    const [token, setToken] = useState(tokenDaUrl);
    const [novaSenha, setNovaSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [carregando, setCarregando] = useState(false);

    // Remove ?token=... da barra de endereço assim que for capturado pelo estado.
    useEffect(() => {
        if (window.location.search.includes('token=') && window.history.replaceState) {
            const params = new URLSearchParams(window.location.search);
            params.delete('token');
            const novaQuery = params.toString();
            const novaUrl = `${window.location.pathname}${novaQuery ? `?${novaQuery}` : ''}${window.location.hash}`;
            window.history.replaceState(null, '', novaUrl);
        }
    }, []);

    const erros = authService.validarForcaSenha(novaSenha);

    const handleSolicitar = async (e) => {
        e.preventDefault();
        setCarregando(true);
        try {
            const resposta = await authService.recuperarSenha(email.trim().toLowerCase());
            // Em ambiente de desenvolvimento o backend retorna o token direto na resposta.
            if (resposta?.token) {
                setToken(resposta.token);
                setEtapa('redefinir');
            } else {
                setEtapa('enviado');
            }
            Swal.fire({
                icon: 'info',
                title: 'Verifique seu e-mail',
                text: resposta?.message || 'Se o e-mail existir, um link de recuperação foi enviado.',
                confirmButtonColor: '#2563eb'
            });
        } catch (err) {
            const mensagem = err instanceof ApiError ? err.message : 'Não foi possível solicitar a recuperação.';
            Swal.fire({ icon: 'error', title: 'Erro', text: mensagem, confirmButtonColor: '#2563eb' });
        } finally {
            setCarregando(false);
        }
    };

    const handleRedefinir = async (e) => {
        e.preventDefault();

        if (!token.trim()) {
            Swal.fire({
                icon: 'error',
                title: 'Link inválido',
                text: 'Abra novamente o link recebido no seu e-mail ou solicite uma nova redefinição.',
                confirmButtonColor: '#2563eb'
            });
            setEtapa('email');
            return;
        }

        if (erros.length > 0) {
            Swal.fire({
                icon: 'warning',
                title: 'Senha fraca',
                text: `A nova senha precisa ter: ${erros.join(', ')}.`,
                confirmButtonColor: '#2563eb'
            });
            return;
        }

        if (novaSenha !== confirmarSenha) {
            Swal.fire({ icon: 'warning', title: 'Senhas não conferem', confirmButtonColor: '#2563eb' });
            return;
        }

        setCarregando(true);
        try {
            await authService.redefinirSenha(token.trim(), novaSenha);
            Swal.fire({
                icon: 'success',
                title: 'Senha definida com sucesso!',
                text: 'Faça login com a nova senha.',
                timer: 2200,
                showConfirmButton: false
            });
            onVoltar();
        } catch (err) {
            const mensagem = err instanceof ApiError ? err.message : 'Não foi possível redefinir a senha.';
            Swal.fire({ icon: 'error', title: 'Erro', text: mensagem, confirmButtonColor: '#2563eb' });
        } finally {
            setCarregando(false);
        }
    };

    const subtitulo =
        etapa === 'email'
            ? 'Informe seu e-mail para receber o link de recuperação.'
            : etapa === 'enviado'
              ? 'Verifique sua caixa de entrada e clique no link enviado.'
              : 'Defina sua nova senha para acessar o Radar 2030.';

    return (
        <div style={{ padding: '2rem', maxWidth: '420px', margin: '0 auto' }}>
            <h2 style={{ color: '#1e293b', marginBottom: '0.3rem' }}>
                {etapa === 'redefinir' ? 'Definir Senha' : 'Recuperar Senha'}
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                {subtitulo}
            </p>

            {etapa === 'email' ? (
                <form onSubmit={handleSolicitar} style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <label style={estiloLabel}>E-mail</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={estiloInput} />

                    <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1rem' }}>
                        <button type="button" onClick={onVoltar} style={{ flex: 1, background: '#e2e8f0', border: 'none', padding: '0.7rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', color: '#475569' }}>
                            Voltar
                        </button>
                        <button type="submit" disabled={carregando} style={{ flex: 1, background: '#0b4383', color: '#fff', border: 'none', padding: '0.7rem', borderRadius: '6px', cursor: carregando ? 'wait' : 'pointer', fontWeight: '600' }}>
                            {carregando ? 'Enviando...' : 'Enviar'}
                        </button>
                    </div>
                </form>
            ) : etapa === 'enviado' ? (
                <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <p style={{ color: '#334155', fontSize: '0.92rem', lineHeight: 1.5, marginTop: 0 }}>
                        Se o e-mail informado estiver cadastrado, enviamos um link seguro para redefinir sua senha. Confira também a caixa de spam.
                    </p>
                    <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1rem' }}>
                        <button type="button" onClick={() => setEtapa('email')} style={{ flex: 1, background: '#e2e8f0', border: 'none', padding: '0.7rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', color: '#475569' }}>
                            Reenviar
                        </button>
                        <button type="button" onClick={onVoltar} style={{ flex: 1, background: '#0b4383', color: '#fff', border: 'none', padding: '0.7rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>
                            Voltar
                        </button>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleRedefinir} style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <label style={estiloLabel}>Nova senha</label>
                    <input type="password" value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)} required style={estiloInput} />
                    <p style={{ fontSize: '0.78rem', color: erros.length > 0 && novaSenha ? '#dc2626' : '#64748b', margin: '0 0 1rem 0' }}>
                        Mínimo 8 caracteres, 1 maiúscula e 1 número.
                    </p>

                    <label style={estiloLabel}>Confirmar nova senha</label>
                    <input type="password" value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)} required style={estiloInput} />

                    <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1rem' }}>
                        <button type="button" onClick={onVoltar} style={{ flex: 1, background: '#e2e8f0', border: 'none', padding: '0.7rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', color: '#475569' }}>
                            Voltar
                        </button>
                        <button type="submit" disabled={carregando} style={{ flex: 1, background: '#0b4383', color: '#fff', border: 'none', padding: '0.7rem', borderRadius: '6px', cursor: carregando ? 'wait' : 'pointer', fontWeight: '600' }}>
                            {carregando ? 'Salvando...' : 'Redefinir'}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}

const estiloLabel = { display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#475569', marginBottom: '6px' };
const estiloInput = { width: '100%', padding: '0.6rem', marginBottom: '1rem', border: '1px solid #cbd5e1', borderRadius: '6px', boxSizing: 'border-box' };
