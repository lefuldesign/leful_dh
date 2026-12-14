import React from 'react';
import { Link, useLocation } from '@/lib/legacy-router';
import { FaCheckCircle } from '@/legacy/components/FlatIcons';

export default function AgendamentoConfirmado() {
  const { state } = useLocation();
  const { agendamento } = state || {};

  if (!agendamento) return <main className="lf-feedback"><h1>Confira seu agendamento</h1><p>Não há dados de uma reserva neste endereço. Confira a confirmação enviada pelo serviço de agenda ou abra o calendário oficial.</p><Link to="/Agendamento" className="btn btn-outline-primary">Abrir página de agendamento</Link></main>;
  return (
    <div className="confirmacao-container">
      <div className="confirmacao-card">
        <FaCheckCircle className="success-icon" />
        <h1>Agendamento Confirmado!</h1>
        
        <div className="detalhes-agendamento">
          <p><strong>Nome:</strong> {agendamento?.nome}</p>
          <p><strong>Data:</strong> {agendamento?.data}</p>
          <p><strong>Horário:</strong> {agendamento?.horario}</p>
          <p><strong>Tipo:</strong> {agendamento?.tipoConsulta}</p>
        </div>
        
        <p className="instrucoes">
          Você receberá um e-mail de confirmação com os detalhes da reunião.
          <br />
          Caso precise reagendar, entre em contato pelo e-mail contato@leful.com.br
        </p>
      </div>
    </div>
  );
}