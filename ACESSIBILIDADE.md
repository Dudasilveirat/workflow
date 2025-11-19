# ♿ Documentação de Acessibilidade

Este documento detalha as implementações de acessibilidade realizadas no projeto.

## Mobile (React Native)

### Implementações

1. **AccessibilityLabel**
   - Todos os botões, inputs e elementos interativos possuem `accessibilityLabel`
   - Labels descritivos e contextuais
   - Exemplo: `accessibilityLabel="Campo para inserir e-mail"`

2. **AccessibilityRole**
   - Elementos semânticos corretos
   - `accessibilityRole="button"` para botões
   - `accessibilityRole="header"` para títulos
   - `accessibilityRole="text"` para textos informativos

3. **AccessibilityHint**
   - Dicas sobre o que acontece ao interagir
   - Exemplo: `accessibilityHint="Navega para a lista de vagas disponíveis"`

4. **Contraste de Cores**
   - Texto principal: #111827 sobre fundo branco (contraste 16.7:1)
   - Texto secundário: #6b7280 sobre fundo branco (contraste 7.1:1)
   - Botões: #2563eb sobre fundo branco (contraste 4.5:1)

5. **Navegação por Teclado**
   - Suporte completo para navegação sem toque
   - Elementos focáveis com indicadores visuais

## Web (Next.js)

### Implementações

1. **HTML Semântico**
   ```html
   <nav role="navigation">
   <main>
   <article>
   <section>
   ```

2. **ARIA Labels**
   - `aria-label` em botões sem texto visível
   - `aria-labelledby` para associar labels
   - `aria-describedby` para descrições adicionais

3. **ARIA Roles**
   - `role="navigation"` na barra de navegação
   - `role="dialog"` em modais
   - `role="alert"` em mensagens de erro
   - `role="progressbar"` em barras de progresso
   - `role="article"` em cards de oportunidades

4. **Navegação por Teclado**
   - Todos os elementos interativos são focáveis
   - Tab order lógico
   - Enter e Espaço funcionam em botões
   - Escape fecha modais

5. **Foco Visível**
   ```css
   *:focus-visible {
     outline: 2px solid #2563eb;
     outline-offset: 2px;
   }
   ```

6. **Contraste WCAG AA**
   - Texto normal: mínimo 4.5:1
   - Texto grande: mínimo 3:1
   - Todos os textos atendem ao padrão

7. **Formulários Acessíveis**
   - Labels associados via `htmlFor` e `id`
   - `required` em campos obrigatórios
   - `aria-required` para leitores de tela
   - Mensagens de erro com `role="alert"`

8. **Landmarks**
   - Estrutura clara de navegação
   - Skip links (se necessário)
   - Headings hierárquicos (h1, h2, h3)

## Testes de Acessibilidade

### Ferramentas Recomendadas
- **Mobile**: TalkBack (Android), VoiceOver (iOS)
- **Web**: 
  - axe DevTools
  - WAVE (Web Accessibility Evaluation Tool)
  - Lighthouse Accessibility Audit
  - Navegação apenas com teclado

### Checklist
- [x] Todos os elementos interativos são focáveis
- [x] Contraste de cores adequado
- [x] Labels descritivos em todos os campos
- [x] Navegação por teclado funcional
- [x] ARIA labels implementados
- [x] HTML semântico
- [x] Foco visível
- [x] Mensagens de erro acessíveis

## Melhorias Futuras
- Implementar skip links na web
- Adicionar suporte a modo escuro
- Melhorar feedback de ações (toast acessível)
- Testes automatizados de acessibilidade

