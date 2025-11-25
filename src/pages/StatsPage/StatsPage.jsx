import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getStatsSummary, getStatsByCategory } from '../../services/apiService';
import styles from './StatsPage.module.css';
import StatCard from '../../components/StatCard/StatCard';
import { FiCalendar, FiStar, FiBarChart } from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
// bom tem algumas coisas funcionado entao toma cuidado e nao mexe kk

// Cores para o grafico de pizza alinhadas com nossa paleta
const COLORS = ['var(--color-primary)', 'var(--color-secondary)', 'var(--color-accent)', '#8b5cf6', '#ec4899'];

const StatsPage = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;
      try {
        setIsLoading(true);
        const [summaryData, categoryStats] = await Promise.all([
          getStatsSummary(user.id_usuario),
          getStatsByCategory(user.id_usuario)
        ]);
        setSummary(summaryData);
        setCategoryData(categoryStats);
      } catch (error) {
        console.error("Erro ao buscar estatísticas:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, [user]);

  if (isLoading) {
    return <p>Carregando estatísticas...</p>;
  }

  if (!summary) {
    return <p>Não foi possível carregar os dados.</p>;
  }

  return (
    <div className={styles.statsPage}>
      <h1 className={styles.pageTitle}>Estatísticas</h1>
      
      {/* Cards de Resumo */}
      <div className={styles.summaryGrid}>
        <StatCard title="Total de Eventos" value={summary.total_eventos} icon={<FiCalendar />} />
        <StatCard title="Total de Avaliações" value={summary.total_avaliacoes} icon={<FiStar />} />
        <StatCard title="Média de Notas" value={summary.media_notas} icon={<FiBarChart />} />
      </div>

      {/* Grafico de Pizza */}
      <div className={styles.chartContainer}>
        <h2 className={styles.chartTitle}>Eventos por Categoria</h2>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="valor"
              nameKey="nome"
              cx="50%"
              cy="50%"
              outerRadius={150}
              fill="#8884d8"
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatsPage;