<template>
    <button class="cta-button">
                    <span>Забронировать</span>
                    </button>
</template>

<style>
.cta-button {
    padding: 0.75rem 1.5rem;
    background: linear-gradient(135deg, #00ce62, #00ce62);
    color: white;
    border: none;
    height: 42px;
    border-radius: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 2px 12px rgba(44, 85, 48, 0.2);
    width: 100%;
}


.cta-button:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 20px rgba(44, 85, 48, 0.3);
}

.cta-button span {
    text-decoration: none;
    color: white;
    display: block;

}


</style>