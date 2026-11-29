# Protótipo — Sistema de Vigilância Epidemiológica
Protótipo demonstrativo com mapa de concentração por locais frequentados, painel lateral e dados sintéticos em CSV.Protótipo demonstrativo com mapa de concentração por locais frequentados, painel lateral e dados sintéticos em CSV.

## O que é?
Este é o Sistema de Vigilância Epidemiológica, uma plataforma desenvolvida para auxiliar na identificação precoce de possíveis surtos de doenças, utilizando informações de atendimentos de saúde.
A proposta é analisar não apenas doenças já diagnosticadas, mas também sintomas relatados pelos pacientes, permitindo identificar padrões que podem indicar um possível problema epidemiológico.
Um dos principais recursos é o cruzamento de dados dos pacientes. O sistema busca identificar locais que eles têm em comum, como escolas, empresas e outros ambientes frequentados. Ao relacionar essas informações com sintomas, datas e regiões, é possível encontrar concentrações de casos e possíveis pontos de exposição em comum.
No painel, podemos acompanhar indicadores, visualizar a distribuição geográfica dos registros e observar áreas com maior concentração de ocorrências. O mapa facilita a identificação de padrões que poderiam passar despercebidos quando os atendimentos são analisados individualmente.
Assim, o sistema busca apoiar o trabalho das equipes de vigilância epidemiológica, fornecendo informações para direcionar investigações e auxiliar na identificação precoce de possíveis surtos, atuando de forma complementar aos sistemas oficiais, como o SINAN.

## Funcionalidades

- **Mapa interativo de vigilância epidemiológica:** Visualização geográfica de concentrações de atendimentos com características clínicas semelhantes, representadas por áreas de calor (*heatmaps*) ou agrupamentos visuais cuja intensidade aumenta conforme a quantidade de registros.
- **Filtro temporal:** Consulta e comparação dos dados epidemiológicos considerando os últimos 7, 15 e 30 dias.
- **Visualização detalhada das concentrações:** Exibição da quantidade de pacientes, sintomas mais frequentes, grupos sindrômicos predominantes, doenças confirmadas e possíveis diagnósticos associados aos padrões identificados.
- **Identificação de possíveis doenças:** Análise de combinações de sintomas para apontar doenças que possam estar relacionadas aos registros, sem substituir a avaliação ou o diagnóstico médico.
- **Cruzamento de dados epidemiológicos:** Identificação de possíveis relações entre pacientes a partir de informações como locais de trabalho, instituições de ensino e outros ambientes compartilhados.
- **Análise geográfica e temporal:** Identificação de concentrações de atendimentos e alterações nos padrões de ocorrência de sintomas em diferentes regiões e períodos.

## Melhorias planejadas

- **Base histórica epidemiológica:** Incorporação de dados de anos anteriores para estabelecer padrões de referência e permitir comparações mais precisas com os registros atuais.
- **Detecção estatística de anomalias:** Implementação de métodos estatísticos para identificar aumentos incomuns de sintomas, síndromes e atendimentos em determinadas regiões.
- **Análise de sazonalidade:** Identificação de padrões recorrentes em diferentes épocas do ano, permitindo distinguir variações esperadas de possíveis anomalias.
- **Aprimoramento das análises inteligentes:** Evolução dos mecanismos de identificação de padrões e correlações epidemiológicas, buscando melhorar a precisão dos alertas e reduzir falsos positivos.

## Funcionalidades futuras

- **Investigações epidemiológicas:** Possibilidade de iniciar, registrar e acompanhar investigações a partir de alertas ou concentrações identificadas pelo sistema.
- **Ampliação da identificação cadastral:** Inclusão de informações como nome e CPF, quando legalmente justificada e necessária, para auxiliar profissionais autorizados durante investigações epidemiológicas.
- **Registro de locais de exposição:** Inclusão de eventos e locais temporários frequentados pelos pacientes, como shows, festas, eventos públicos e outros ambientes de possível exposição coletiva.
- **Relatórios de investigação:** Geração de relatórios contendo dados coletados, pacientes envolvidos, locais relacionados, hipóteses levantadas, procedimentos realizados e conclusões das investigações.
- **Rastreamento de possíveis conexões epidemiológicas:** Identificação de relações entre pacientes, ambientes compartilhados e regiões geográficas para auxiliar na investigação de possíveis fontes de exposição.
- **Acompanhamento de investigações:** Histórico de investigações, atualização de status, registro de responsáveis e acompanhamento das medidas adotadas.
## Futuras melhorias

## Linguagens e tecnologias
- **Python**: API e agregação dos dados.
- **HTML**: estrutura da interface.
- **CSS**: layout e aparência.
- **JavaScript**: mapa interativo e atualização do painel.
- **SQL não é necessário nesta versão**: os dados demonstrativos são lidos diretamente dos CSVs.
- **FastAPI**: servidor HTTP.
- **Leaflet + OpenStreetMap**: mapa.

## Requisitos
- Python 3.10 ou superior
- VS Code
- Extensão Python do VS Code (recomendado)
- Internet para carregar os mapas do OpenStreetMap e a biblioteca Leaflet via CDN.

## Como executar no VS Code

1. Extraia o ZIP.
2. Abra a pasta `VIGILANCIA_EPIDEMIOLOGICO` no VS Code.
3. Abra o terminal integrado (**Terminal > Novo Terminal**).
4. Crie um ambiente virtual:

   **Windows (PowerShell):**
   ```powershell
   py -m venv .venv
   .venv\Scripts\Activate.ps1
   ```

   **macOS / Linux:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

5. Instale as dependências:
   ```bash
   pip install -r requirements.txt
   ```

6. Inicie o servidor:
   ```bash
   uvicorn app.main:app --reload
   ```

7. Abra no navegador:
   **http://127.0.0.1:8000**

   Documentação interativa da API:
   **http://127.0.0.1:8000/docs**

Para parar o servidor, pressione `Ctrl + C` no terminal.

## Arquivos CSV
- `data/locais.csv`: locais fictícios e coordenadas aproximadas.
- `data/pacientes.csv`: identificadores fictícios, idade e sexo.
- `data/frequencia_locais.csv`: locais e datas de visita fictícios.
- `data/sintomas.csv`: sintomas associados aos pacientes fictícios.
- `data/diagnosticos.csv`: diagnósticos fictícios, separados em confirmado e suspeito.

## Limitações importantes
- Todos os dados são sintéticos; não representam pessoas ou ocorrências reais.
- A associação entre paciente e local frequentado é apenas um dado de demonstração. Não comprova exposição, contágio ou causalidade.
- A contagem exibida é de pacientes únicos associados ao local no período, não uma estimativa clínica de infectados.
- As hipóteses não são diagnósticos médicos. A validação epidemiológica deve ser feita por profissionais.
- O protótipo não implementa autenticação, integração com hospitais, LGPD em produção, nem banco de dados persistente.
- A janela temporal usa a data atual do servidor e os eventos CSV foram gerados para novembro de 2026.
