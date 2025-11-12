// ============================================================================
// Template e ciclo de montagem da rota "register"
// ============================================================================

import { registerOptions, benefits } from '../data/registerData.js';
import { initRegisterForm } from '../modules/registerForm.js';

const renderRegisterOptions = () => registerOptions.map((option, index) => `
    <button
        class="card col-span-12 md:col-span-4 register-option${index === 0 ? ' active' : ''}"
        type="button"
        data-type="${option.type}"
        aria-pressed="${index === 0 ? 'true' : 'false'}">
        <div class="badge ${option.badge}">${option.icon}</div>
        <h3>${option.title}</h3>
        <p>${option.description}</p>
    </button>
`).join('');

const renderBenefits = () => benefits.map(benefit => `
    <article class="card text-center">
        <div class="badge ${benefit.badge}">${benefit.title.split(' ')[0]}</div>
        <h3>${benefit.title}</h3>
        <p>${benefit.description}</p>
    </article>
`).join('');

export function renderRegister() {
    return `
        <section class="register-hero py-80 text-center" aria-labelledby="register-title">
            <div class="container stack-lg">
                <span class="badge badge-secondary">Cadastro gratuito e seguro</span>
                <h1 id="register-title">Junte-se à nossa causa</h1>
                <p>Cadastre-se como voluntário, doador ou organização e comece a transformar vidas agora mesmo.</p>
            </div>
        </section>

        <section class="section" aria-labelledby="register-types-title">
            <div class="container stack-lg">
                <header class="section-header">
                    <h2 id="register-types-title">Como você quer participar?</h2>
                    <p>Selecione um perfil para personalizarmos o formulário de acordo com suas necessidades.</p>
                </header>
                <div class="grid grid-12 gap-lg" data-register-options>
                    ${renderRegisterOptions()}
                </div>
            </div>
        </section>

        <section class="section bg-neutral-50" aria-labelledby="register-form-title">
            <div class="container stack-lg">
                <header class="section-header">
                    <h2 id="register-form-title">Formulário de Cadastro</h2>
                    <p>Campos obrigatórios estão destacados e possuem validação em tempo real.</p>
                </header>

                <form class="form" id="registerForm" novalidate>
                    <fieldset class="form-section">
                        <legend>Informações pessoais</legend>
                        <div class="form-row two-columns">
                            <div class="form-group">
                                <label for="nome">Nome completo *</label>
                                <input type="text" id="nome" name="nome" required
                                       pattern="[A-Za-zÀ-ÿ\\s]{2,100}"
                                       title="Digite seu nome completo (mínimo 2 caracteres)"
                                       aria-describedby="nome-helper">
                                <span class="form-helper" id="nome-helper">Use apenas letras</span>
                            </div>
                            <div class="form-group">
                                <label for="email">E-mail *</label>
                                <input type="email" id="email" name="email" required
                                       pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$"
                                       title="Digite um e-mail válido">
                            </div>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-group">
                                <label for="cpf">CPF *</label>
                                <input type="text" id="cpf" name="cpf" required
                                       pattern="\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}"
                                       placeholder="000.000.000-00"
                                       maxlength="14"
                                       title="Digite seu CPF no formato 000.000.000-00">
                            </div>
                            <div class="form-group">
                                <label for="telefone">Telefone *</label>
                                <input type="tel" id="telefone" name="telefone" required
                                       pattern="\\(\\d{2}\\)\\s\\d{4,5}-\\d{4}"
                                       placeholder="(00) 00000-0000"
                                       maxlength="15"
                                       title="Digite seu telefone no formato (00) 00000-0000">
                            </div>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-group">
                                <label for="dataNascimento">Data de nascimento *</label>
                                <input type="date" id="dataNascimento" name="dataNascimento" required max="2010-01-01">
                            </div>
                            <div class="form-group">
                                <label for="genero">Gênero</label>
                                <select id="genero" name="genero">
                                    <option value="">Selecione</option>
                                    <option value="masculino">Masculino</option>
                                    <option value="feminino">Feminino</option>
                                    <option value="nao-binario">Não-binário</option>
                                    <option value="outro">Outro</option>
                                    <option value="prefiro-nao-informar">Prefiro não informar</option>
                                </select>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset class="form-section">
                        <legend>Endereço</legend>
                        <div class="form-row two-columns">
                            <div class="form-group">
                                <label for="cep">CEP *</label>
                                <input type="text" id="cep" name="cep" required
                                       pattern="\\d{5}-?\\d{3}"
                                       placeholder="00000-000"
                                       maxlength="9">
                            </div>
                            <div class="form-group">
                                <label for="estado">Estado *</label>
                                <select id="estado" name="estado" required>
                                    <option value="">Selecione</option>
                                    <option value="AC">Acre</option>
                                    <option value="AL">Alagoas</option>
                                    <option value="AP">Amapá</option>
                                    <option value="AM">Amazonas</option>
                                    <option value="BA">Bahia</option>
                                    <option value="CE">Ceará</option>
                                    <option value="DF">Distrito Federal</option>
                                    <option value="ES">Espírito Santo</option>
                                    <option value="GO">Goiás</option>
                                    <option value="MA">Maranhão</option>
                                    <option value="MT">Mato Grosso</option>
                                    <option value="MS">Mato Grosso do Sul</option>
                                    <option value="MG">Minas Gerais</option>
                                    <option value="PA">Pará</option>
                                    <option value="PB">Paraíba</option>
                                    <option value="PR">Paraná</option>
                                    <option value="PE">Pernambuco</option>
                                    <option value="PI">Piauí</option>
                                    <option value="RJ">Rio de Janeiro</option>
                                    <option value="RN">Rio Grande do Norte</option>
                                    <option value="RS">Rio Grande do Sul</option>
                                    <option value="RO">Rondônia</option>
                                    <option value="RR">Roraima</option>
                                    <option value="SC">Santa Catarina</option>
                                    <option value="SP">São Paulo</option>
                                    <option value="SE">Sergipe</option>
                                    <option value="TO">Tocantins</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-group">
                                <label for="cidade">Cidade *</label>
                                <input type="text" id="cidade" name="cidade" required
                                       pattern="[A-Za-zÀ-ÿ\\s]{2,50}">
                            </div>
                            <div class="form-group">
                                <label for="bairro">Bairro *</label>
                                <input type="text" id="bairro" name="bairro" required
                                       pattern="[A-Za-zÀ-ÿ\\s]{2,50}">
                            </div>
                        </div>

                        <div class="form-row two-columns">
                            <div class="form-group">
                                <label for="logradouro">Logradouro *</label>
                                <input type="text" id="logradouro" name="logradouro" required
                                       pattern="[A-Za-zÀ-ÿ\\s\\d]{5,100}">
                            </div>
                            <div class="form-group">
                                <label for="numero">Número *</label>
                                <input type="text" id="numero" name="numero" required
                                       pattern="\\d+[A-Za-z]?">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="complemento">Complemento</label>
                            <input type="text" id="complemento" name="complemento" placeholder="Apartamento, bloco, etc.">
                        </div>
                    </fieldset>

                    <fieldset class="form-section" id="voluntarioFields" data-register-section="voluntario">
                        <legend>Informações do voluntário</legend>
                        <div class="form-row two-columns">
                            <div class="form-group">
                                <label for="areaInteresse">Área de interesse *</label>
                                <select id="areaInteresse" name="areaInteresse" data-required="true">
                                    <option value="">Selecione</option>
                                    <option value="educacao">Educação</option>
                                    <option value="saude">Saúde</option>
                                    <option value="meio-ambiente">Meio Ambiente</option>
                                    <option value="assistencia-social">Assistência Social</option>
                                    <option value="cultura">Cultura</option>
                                    <option value="esporte">Esporte</option>
                                    <option value="tecnologia">Tecnologia</option>
                                    <option value="outro">Outro</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="disponibilidade">Disponibilidade *</label>
                                <select id="disponibilidade" name="disponibilidade" data-required="true">
                                    <option value="">Selecione</option>
                                    <option value="finais-semana">Finais de semana</option>
                                    <option value="dias-uteis">Dias úteis</option>
                                    <option value="feriados">Feriados</option>
                                    <option value="flexivel">Flexível</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="experiencia">Experiência anterior</label>
                            <textarea id="experiencia" name="experiencia" rows="4"
                                      placeholder="Conte-nos sobre sua experiência em voluntariado ou trabalho social..."></textarea>
                        </div>
                    </fieldset>

                    <fieldset class="form-section" id="doadorFields" data-register-section="doador" hidden>
                        <legend>Informações do doador</legend>
                        <div class="form-row two-columns">
                            <div class="form-group">
                                <label for="tipoDoacao">Tipo de doação preferida *</label>
                                <select id="tipoDoacao" name="tipoDoacao" data-required="true">
                                    <option value="">Selecione</option>
                                    <option value="unica">Doação única</option>
                                    <option value="mensal">Doação mensal</option>
                                    <option value="trimestral">Doação trimestral</option>
                                    <option value="anual">Doação anual</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="valorDoacao">Valor médio de doação (R$)</label>
                                <select id="valorDoacao" name="valorDoacao">
                                    <option value="">Selecione</option>
                                    <option value="ate-50">Até R$ 50</option>
                                    <option value="50-100">R$ 50 - R$ 100</option>
                                    <option value="100-200">R$ 100 - R$ 200</option>
                                    <option value="200-500">R$ 200 - R$ 500</option>
                                    <option value="acima-500">Acima de R$ 500</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-group">
                            <span class="form-helper">Selecione as causas que deseja apoiar</span>
                            <div class="checkbox-group">
                                <label class="checkbox-label"><input type="checkbox" name="areasApoio" value="educacao"> Educação</label>
                                <label class="checkbox-label"><input type="checkbox" name="areasApoio" value="saude"> Saúde</label>
                                <label class="checkbox-label"><input type="checkbox" name="areasApoio" value="meio-ambiente"> Meio Ambiente</label>
                                <label class="checkbox-label"><input type="checkbox" name="areasApoio" value="assistencia-social"> Assistência Social</label>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset class="form-section" id="organizacaoFields" data-register-section="organizacao" hidden>
                        <legend>Informações da organização</legend>
                        <div class="form-row two-columns">
                            <div class="form-group">
                                <label for="nomeOrganizacao">Nome da organização *</label>
                                <input type="text" id="nomeOrganizacao" name="nomeOrganizacao"
                                       pattern="[A-Za-zÀ-ÿ\\s]{2,100}" data-required="true">
                            </div>
                            <div class="form-group">
                                <label for="cnpj">CNPJ *</label>
                                <input type="text" id="cnpj" name="cnpj"
                                       pattern="\\d{2}\\.\\d{3}\\.\\d{3}/\\d{4}-\\d{2}"
                                       placeholder="00.000.000/0000-00"
                                       maxlength="18"
                                       data-required="true">
                            </div>
                        </div>
                        <div class="form-row two-columns">
                            <div class="form-group">
                                <label for="areaAtuacao">Área de atuação *</label>
                                <select id="areaAtuacao" name="areaAtuacao" data-required="true">
                                    <option value="">Selecione</option>
                                    <option value="educacao">Educação</option>
                                    <option value="saude">Saúde</option>
                                    <option value="meio-ambiente">Meio Ambiente</option>
                                    <option value="assistencia-social">Assistência Social</option>
                                    <option value="cultura">Cultura</option>
                                    <option value="esporte">Esporte</option>
                                    <option value="direitos-humanos">Direitos Humanos</option>
                                    <option value="outro">Outro</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="tamanhoOrganizacao">Tamanho</label>
                                <select id="tamanhoOrganizacao" name="tamanhoOrganizacao">
                                    <option value="">Selecione</option>
                                    <option value="pequena">Pequena (até 10 pessoas)</option>
                                    <option value="media">Média (11-50 pessoas)</option>
                                    <option value="grande">Grande (acima de 50 pessoas)</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="descricaoOrganizacao">Descrição</label>
                            <textarea id="descricaoOrganizacao" name="descricaoOrganizacao" rows="4"
                                      placeholder="Conte-nos sobre a missão e atividades da sua organização..."></textarea>
                        </div>
                    </fieldset>

                    <fieldset class="form-section">
                        <legend>Termos e consentimentos</legend>
                        <label class="checkbox-label">
                            <input type="checkbox" id="aceitaTermos" name="aceitaTermos" required>
                            Li e aceito os <a href="#" target="_blank" rel="noopener noreferrer">Termos de Uso</a> e <a href="#" target="_blank" rel="noopener noreferrer">Política de Privacidade</a> *
                        </label>
                        <label class="checkbox-label">
                            <input type="checkbox" id="aceitaComunicacoes" name="aceitaComunicacoes">
                            Desejo receber comunicações sobre projetos e oportunidades
                        </label>
                    </fieldset>

                    <div class="flex flex-wrap" style="justify-content:flex-end;">
                        <button class="btn btn-secondary" type="button" id="limparFormulario">Limpar formulário</button>
                        <button class="btn btn-primary" type="submit" id="enviarFormulario">Cadastrar</button>
                    </div>
                </form>
            </div>
        </section>

        <section class="section" aria-labelledby="benefits-title">
            <div class="container stack-lg">
                <header class="section-header">
                    <h2 id="benefits-title">Benefícios de se cadastrar</h2>
                    <p>Disponíveis para todos os perfis após a aprovação do cadastro.</p>
                </header>
                <div class="benefits-grid">
                    ${renderBenefits()}
                </div>
            </div>
        </section>
    `;
}

export function mountRegister(rootElement) {
    initRegisterForm(rootElement);
}

