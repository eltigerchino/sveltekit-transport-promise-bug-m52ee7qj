<script>
	let {data} = $props();
</script>

Now: {#await data.now}Loading...{:then value}{value.toLocaleString()}{/await}
