import { Box, Image, Button, Select } from '@tiendanube/nube-sdk-jsx';
import { keyframes, styled } from '@tiendanube/nube-sdk-ui';

// Animação de 2s, o mesmo problema, a cada 1s que o slot é renderizado, ele reinicia a animação
// em outros casos no SuperCheckout, a animação nem chega a funcionar pq é uma animação mais complexa (slide)
// o box que tem o keyframes faz o re-ender igual os outros blocos com callbacks (onClick, onChange, etc)
const pulse = keyframes`
   0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
`;

const selectStyles = {
	height: '36px',
	border: 'none',
	cursor: 'pointer',
	gridColumnStart: 1,
	gridRowStart: 1,
	width: '100%',
	appearance: 'none',
	padding: '0.375rem 2rem 0.375rem 0.75rem',
	fontSize: '1rem',
	outline: '1px solid #d1d5db',
	marginTop: '0.5rem',
};


const ProductsCart = ({ product }) => {
	const ContainerBox = styled(Box)`
		width: 250px;
		height: 250px;
		display: flex;
		flex-direction: column;
	`;

	// O uso do botão seria para redirecionar ao clicar na imagem
	const ButtonImage = styled(Button)`
		unset all !important;
		background-color: transparent;
		padding: 0px;
		cursor: pointer;
		width: 100%;
		height: 100%;
		
	`;

	// ex: (onClick={console.log}) a imagem (na verdade o botão) não irá ficar renderizando a cada 1s (é a funcionalidade desse bloco ficticio)
	// mas se colocar uma função (ex: onClick={redirectProduto}) ele já começa a renderizar a cada 1s (abra o devtools).
	const redirectProduto = () => {
		console.log(product.url);
	};

	const handleChange = (value) => {
		console.log(value);
	}

	return <ContainerBox>
		<ButtonImage onClick={redirectProduto}>
			<Image src={product.thumbnail} alt={product.name} style={{ width: '100%', height: '100%', borderRadius: '8px', objectFit: 'cover' }} />
		</ButtonImage>

		<Select
			id={`select-${product.id}`}
			name="select-product"
			label=""
			style={{
				select: {
					...selectStyles,
				},
			}}
			value="Selecione antes de trocar"
			// Mesma coisa, (onChange={console.log} irá funcionar, mas se passar uma função, ele vai ficar renderizando a cada 1s novamente (é a funcionalidade desse bloco ficticio))
			// Mesma coisa se vc tirar o onChange, irá funcionar, mas assim não consigo pegar o valor selecionado :p
			// Impossivel de ler/selecionar a variante, alguns usuários tem MUITAS variantes, fica inviável. 
			onChange={handleChange}
			options={[
				{ value: "Clique rápido", label: "Clique rápido" },
				{ value: "Não perca o tempo", label: "Não perca o tempo" },
				{ value: "Vai mudar já já", label: "Vai mudar já já" },
				{ value: "Consegue acompanhar?", label: "Consegue acompanhar?" },
				{ value: "Mantém o foco", label: "Mantém o foco" },
				{ value: "Ops, quase!", label: "Ops, quase!" },
				{ value: "É agora!", label: "É agora!" },
				{ value: "Fique atento", label: "Fique atento" },
				{ value: "Selecione antes de trocar", label: "Selecione antes de trocar" },
				{ value: "Boa sorte", label: "Boa sorte" },
			]}
		/>

	</ContainerBox>
};

const ContadorCrossSell = ({ segundos, produtos }) => {

	const Container = styled(Box)`
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		font-size: 24px;
		gap: 4px;
		color: #000000;
		background-color: #FFFFFF;
		border: 2px solid #000000;
		padding: 1.5rem;
		height: 430px;
	`;
	const ContainerSegundos = styled(Box)`
	    width: 30px;
		height: 30px;
		padding: 6px;
		box-sizing: content-box;
		background-color: #FFFFFF;
		border: 2px solid #000000;
		display: flex;
		items-align: center;
		justify-content: center;
		font-weight: bold;
		border-radius: 8px;
		padding: 6px;
		animation: ${pulse} 2s infinite;
	`;

	return <Container>
		<Box style={{ display: 'flex', flexDirection: 'row', gap: '4px', alignItems: 'center' }}>
			Você tem <ContainerSegundos>{segundos.toString()}</ContainerSegundos> Segundos para adicionar o produto!
		</Box>

		<Box style={{ display: 'flex', flexDirection: 'row', gap: '4px', alignItems: 'center', width: '100%' }}>
			{produtos.map((produto) => (
				<ProductsCart product={produto} />
			))}
		</Box>
	</Container>
};

// Um bloco mais simplificado, no supercheckout usamos mais de um bloco no mesmo ui-slot
export async function App(nube: NubeSDK) {
	const state: Readonly<NubeSDKState> = nube.getState();
	const cartItems = state.cart.items;
	let segundos = 60;

	setInterval(() => {
		segundos -= 1;
		if (segundos < 0) segundos = 60;

		nube.send("ui:slot:set", () => ({
			ui: {
				slots: {
					before_contact_form: <ContadorCrossSell produtos={cartItems} segundos={segundos} />,
				},
			},
		}));

	}, 1000);
};
