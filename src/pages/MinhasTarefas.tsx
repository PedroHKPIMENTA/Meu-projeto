import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonItem, IonLabel, IonList, IonBadge, IonCheckbox, IonInput, IonButton, IonDatetime, IonDatetimeButton, IonModal } from '@ionic/react';
import { useState } from 'react';

import './MinhasTarefas.css';

interface Tarefa { nome: string; pontos: number; concluida: boolean; prazo: string; }
const MinhasTarefas: React.FC = () => {
 
  const [pontos, setPontos] = useState(JSON.parse(localStorage.getItem('tarefas') || '[]').filter((item: Tarefa) => item.concluida).reduce((total: number, item: Tarefa) => total + item.pontos, 0));
  const [pontosAcumulados, setPontosAcumulados] = useState(Number(localStorage.getItem('pontosAcumulados')) || 0);
  const [metaPontos, setMetaPontos] = useState(() => {
  const metaSalva = Number(localStorage.getItem('metaPontos'));
  return metaSalva > 0 ? metaSalva : 100;
});
   const [novaTarefa, setNovaTarefa] = useState('');
   const [pontosNovaTarefa, setPontosNovaTarefa] = useState(100);
   const [prazoNovaTarefa, setPrazoNovaTarefa] = useState(new Date().toISOString().slice(0, 10));
      
       const [tarefas, setTarefas] = useState<Tarefa[]>(JSON.parse(localStorage.getItem('tarefas') || '[]'));
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Minhas Tarefas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="pagina-tarefas">
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Minhas Tarefas</IonTitle>
          </IonToolbar>
        </IonHeader>
          <IonInput label="Nova tarefa" placeholder="Digite uma tarefa" value={novaTarefa} onIonInput={(e) => setNovaTarefa(e.detail.value!)}></IonInput>
          <IonInput label="Pontos" type="number" placeholder="100" value={pontosNovaTarefa} onIonInput={(e) => setPontosNovaTarefa(Number(e.detail.value) || 0)}></IonInput>
           <IonInput
  label="Meta de pontos"
  type="number"
  min="1"
  max="1000"
  value={metaPontos}
  onIonInput={(e) => {
    const numeroDigitado = Number(e.detail.value);

    if (numeroDigitado >= 1 && numeroDigitado <= 1000) {
      setMetaPontos(numeroDigitado);
      localStorage.setItem('metaPontos', String(numeroDigitado));
    }
  }}
></IonInput>
           <IonDatetimeButton datetime="prazo-picker"></IonDatetimeButton>
           <IonModal keepContentsMounted={true}>
           <IonDatetime id="prazo-picker" presentation="date" value={prazoNovaTarefa || new Date().toISOString()} onIonChange={(e) => setPrazoNovaTarefa(String(e.detail.value || ''))}></IonDatetime>
           </IonModal>
           <IonButton className="botao-adicionar" onClick={() => {
             if (novaTarefa.trim() !== '') {
              
               const novasTarefas = [...tarefas, { nome: novaTarefa, pontos: pontosNovaTarefa, concluida: false, prazo: prazoNovaTarefa }];
               setTarefas(novasTarefas);
               localStorage.setItem('tarefas', JSON.stringify(novasTarefas));
               localStorage.setItem('nomeTarefa', novaTarefa);
               setNovaTarefa('');
               setPontosNovaTarefa(100);
               setPrazoNovaTarefa(new Date().toISOString().slice(0, 10));
             }
           }}>Adicionar</IonButton>
        <IonList>
         
          {tarefas.map((tarefa, index) => (
            <IonItem key={index} className="tarefa-card">
             <IonCheckbox checked={tarefa.concluida} onIonChange={(e) => { const novasTarefas = tarefas.map((item, i) => i === index ? { ...item, concluida: e.detail.checked } : item); setTarefas(novasTarefas);
             localStorage.setItem('tarefas', JSON.stringify(novasTarefas));
             setPontos(novasTarefas.filter((item) => item.concluida).reduce((total, item) => total + item.pontos, 0)); }}></IonCheckbox>
             <div className="tarefa-info">
  <IonLabel className="tarefa-nome">{tarefa.nome}</IonLabel>
  <IonLabel className="tarefa-prazo">
    Prazo: {tarefa.prazo ? new Date(tarefa.prazo).toLocaleDateString('pt-BR') : 'Sem prazo'}
  </IonLabel>
</div>

              <IonBadge slot="end">{tarefa.pontos} Pontos</IonBadge>
              <IonButton color="danger" onClick={() => { const novasTarefas = tarefas.filter((_, i) => i !== index); setTarefas(novasTarefas); localStorage.setItem('tarefas', JSON.stringify(novasTarefas)); setPontos(novasTarefas.filter((item) => item.concluida).reduce((total, item) => total + item.pontos, 0)); }}>Excluir</IonButton>
            </IonItem>
          ))}
        </IonList>
        <IonLabel className="tarefa-saldo">Progresso: {pontos} de {metaPontos} pontos</IonLabel>
      <IonLabel className="pontos-acumulados">Pontos acumulados: {pontosAcumulados}</IonLabel>
      <IonButton disabled={pontos < metaPontos} onClick={() => { alert('Meta concluída! Parabéns!'); const novoTotalAcumulado = pontosAcumulados + pontos; setPontosAcumulados(novoTotalAcumulado); localStorage.setItem('pontosAcumulados', String(novoTotalAcumulado)); const tarefasRestantes = tarefas.filter((tarefa) => !tarefa.concluida); setTarefas(tarefasRestantes); setPontos(0); localStorage.setItem('tarefas', JSON.stringify(tarefasRestantes)); }}>Finalizar meta</IonButton>
      </IonContent>
    </IonPage>
  );
};

export default MinhasTarefas;
